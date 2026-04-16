import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import EmptyState from '../../components/common/EmptyState';
import { ordersAPI } from '../../api/orders';
import { useAuth } from '../../context/AuthContext';
import useSideBackground from '../../hooks/useSideBackground';
import HomeButton from '../../components/common/HomeButton';

const CANCEL_REASONS = [
  'Ordered by mistake',
  'Delivery taking too long',
  'Want to change items',
  'Other',
];

const MyOrdersScreen = () => {
  useSideBackground('112px');
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('All');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [otherReason, setOtherReason] = useState('');
  const [cancelling, setCancelling] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const tabs = ['All', 'To Receive', 'Cancelled'];
  const statusMap = { 'All': null, 'To Receive': 'Pending', 'Cancelled': 'Cancelled' };

  const fetchOrders = async () => {
    if (!isAuthenticated) { setLoading(false); return; }
    setLoading(true);
    try {
      const status = statusMap[activeTab];
      const data = status ? await ordersAPI.getByStatus(status) : await ordersAPI.getMyOrders();
      if (!status) {
        const priority = { 'Pending': 0, 'Accepted': 1, 'Preparing': 2, 'Delivered': 3, 'Cancelled': 4 };
        data.sort((a, b) => (priority[a.status] ?? 3) - (priority[b.status] ?? 3));
      }
      const filtered = activeTab === 'To Receive'
        ? data.filter(o => o.status !== 'Cancelled')
        : data;
      setOrders(filtered);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, isAuthenticated]);

  const getStatusColor = (status) => {
    const colors = {
      'Pending': 'text-yellow-600 bg-yellow-50',
      'Accepted': 'text-blue-600 bg-blue-50',
      'Preparing': 'text-orange-600 bg-orange-50',
      'Delivered': 'text-green-600 bg-green-50',
      'Cancelled': 'text-red-600 bg-red-50',
    };
    return colors[status] || 'text-gray-600 bg-gray-50';
  };

  const canCancel = (status) => !['Delivered', 'Cancelled'].includes(status);

  const handleCancelSubmit = async () => {
    const reason = cancelReason === 'Other' ? otherReason.trim() : cancelReason;
    if (!reason) return;
    setCancelling(true);
    try {
      await ordersAPI.cancelOrder(cancelTarget.id);
      setOrders(prev => prev.map(o =>
        o.id === cancelTarget.id
          ? { ...o, status: 'Cancelled', cancellationReason: reason }
          : o
      ));
      setCancelTarget(null);
      setCancelReason('');
      setOtherReason('');
      setSuccessMsg('Order cancelled successfully');
      setTimeout(() => setSuccessMsg(''), 3000);
      if (activeTab === 'To Receive') {
        setOrders(prev => prev.filter(o => o.id !== cancelTarget.id));
      }
    } catch (err) {
      console.error('Failed to cancel order:', err);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <div className="bg-white px-4 py-4 shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <button onClick={() => navigate(-1)} className="mr-4"><FiArrowLeft className="w-6 h-6 text-gray-800" /></button>
            <h1 className="text-xl font-bold text-gray-800">My Orders</h1>
          </div>
          <HomeButton />
        </div>
      </div>

      <div className="bg-white sticky z-40" style={{ top: '56px' }}>
        <div className="max-w-2xl mx-auto flex">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 text-center font-semibold transition-colors ${activeTab === tab ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg font-semibold"
          >
            {successMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 max-w-2xl mx-auto w-full">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <EmptyState
              title="Empty List"
              subtitle="You don't have ongoing orders at this time. Start searching for items now by clicking the button below."
              showButton={true}
              buttonText="Explore Restaurants"
              onButtonClick={() => navigate('/')}
            />
          </div>
        ) : (
          <div className="px-4 py-4 space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-800">{order.restaurant}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>{order.status}</span>
                </div>
                <div className="text-sm text-gray-500 space-y-1">
                  <p>{order.items?.length || 0} items</p>
                  <p className="font-semibold text-gray-800">${order.total?.toFixed(2)}</p>
                  <p>{order.paymentMethod}</p>
                  {order.createdAt && <p className="text-xs">{new Date(order.createdAt).toLocaleDateString()}</p>}
                  {order.cancellationReason && (
                    <p className="text-xs text-red-500 italic">Reason: {order.cancellationReason}</p>
                  )}
                </div>
                {canCancel(order.status) && (
                  <button
                    onClick={() => { setCancelTarget(order); setCancelReason(''); setOtherReason(''); }}
                    className="mt-3 px-4 py-2 border border-red-400 text-red-500 rounded-xl text-sm font-semibold hover:bg-red-50 transition-colors"
                  >
                    Cancel Order
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {cancelTarget && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setCancelTarget(null)}
          >
            <motion.div
              className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b">
                <h2 className="text-lg font-bold text-gray-800">Cancel Order</h2>
                <button onClick={() => setCancelTarget(null)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
                  <FiX className="w-4 h-4" />
                </button>
              </div>

              <div className="px-6 py-5">
                <p className="text-gray-700 font-semibold mb-4">Why do you want to cancel this order?</p>
                <div className="space-y-3">
                  {CANCEL_REASONS.map(reason => (
                    <label key={reason} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-colors ${cancelReason === reason ? 'border-primary bg-pink-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input
                        type="radio"
                        name="cancelReason"
                        value={reason}
                        checked={cancelReason === reason}
                        onChange={() => setCancelReason(reason)}
                        className="w-4 h-4 text-primary"
                      />
                      <span className="text-sm font-medium text-gray-700">{reason}</span>
                    </label>
                  ))}
                </div>

                <AnimatePresence>
                  {cancelReason === 'Other' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
                      className="overflow-hidden mt-3"
                    >
                      <textarea
                        value={otherReason}
                        onChange={e => setOtherReason(e.target.value)}
                        placeholder="Please describe your reason..."
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="px-6 pb-5 flex gap-3">
                <button onClick={() => setCancelTarget(null)}
                  className="flex-1 py-3 border-2 border-gray-300 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
                  Keep Order
                </button>
                <button
                  onClick={handleCancelSubmit}
                  disabled={!cancelReason || (cancelReason === 'Other' && !otherReason.trim()) || cancelling}
                  className={`flex-1 py-3 rounded-xl font-semibold transition-colors ${cancelReason && !(cancelReason === 'Other' && !otherReason.trim()) && !cancelling ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                >
                  {cancelling ? 'Cancelling...' : 'Confirm Cancel'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MyOrdersScreen;
