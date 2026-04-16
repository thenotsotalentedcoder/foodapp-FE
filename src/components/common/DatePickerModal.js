import React, { useState } from 'react';
import { FiX, FiChevronRight } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import CustomButton from './CustomButton';

const DatePickerModal = ({ isOpen, onClose, onConfirm }) => {
  const { addToast } = useToast();
  const [selectedDates, setSelectedDates] = useState([]);

  if (!isOpen) return null;

  const generateCalendarDates = () => {
    const dates = [];
    const today = new Date();
    const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      const dateStr = date.toISOString().split('T')[0];
      dates.push({
        dateStr,
        date: date.getDate(),
        day: daysOfWeek[date.getDay()],
        month: months[date.getMonth()],
        isSelected: selectedDates.includes(dateStr)
      });
    }
    
    return dates;
  };

  const toggleDate = (dateStr) => {
    setSelectedDates(prev => 
      prev.includes(dateStr) 
        ? prev.filter(d => d !== dateStr)
        : [...prev, dateStr]
    );
  };

  const handleConfirm = () => {
    if (selectedDates.length === 0) {
      addToast('Please select at least one date', 'warning');
      return;
    }
    
    addToast(`Selected ${selectedDates.length} day${selectedDates.length > 1 ? 's' : ''}`, 'success');
    onConfirm(selectedDates);
    onClose();
  };

  const calendarDates = generateCalendarDates();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
      <div className="bg-white w-full rounded-t-3xl shadow-2xl max-h-[85vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between border-b bg-white">
          <h2 className="text-2xl font-bold text-gray-800">Schedule Delivery Days</h2>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <FiX className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Select Days for Delivery</h3>
            <p className="text-sm text-gray-500 mt-2">Pick 1 to 14 days ahead</p>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-3 mb-8">
            {calendarDates.map((dateObj, index) => (
              <div key={index} className="flex flex-col items-center">
                <span className="text-xs text-gray-500 mb-2 font-medium">
                  {dateObj.day}
                </span>
                <button
                  onClick={() => toggleDate(dateObj.dateStr)}
                  className={`w-12 h-14 rounded-lg flex items-center justify-center text-sm font-semibold transition-all duration-200 ${
                    dateObj.isSelected
                      ? 'bg-primary text-white shadow-lg scale-105'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span>{dateObj.date}</span>
                </button>
              </div>
            ))}
          </div>

          {/* Selected Dates Display */}
          {selectedDates.length > 0 && (
            <div className="mb-6">
              <h4 className="font-semibold text-gray-800 mb-3">Selected Days ({selectedDates.length})</h4>
              <div className="space-y-2">
                {selectedDates.map((dateStr) => {
                  const dateObj = calendarDates.find(d => d.dateStr === dateStr);
                  return (
                    <div key={dateStr} className="flex items-center justify-between bg-primary bg-opacity-10 p-3 rounded-lg border border-primary border-opacity-20">
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-semibold text-primary">{dateObj?.day}</div>
                        <div className="text-sm text-gray-700">{dateObj?.month} {dateObj?.date}</div>
                      </div>
                      <button
                        onClick={() => toggleDate(dateStr)}
                        className="text-primary hover:text-primary hover:opacity-70 transition-opacity"
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-gray-50 space-y-3">
          <CustomButton
            text={`Confirm ${selectedDates.length} Day${selectedDates.length !== 1 ? 's' : ''}`}
            onClick={handleConfirm}
            fullWidth
            textBold
            paddingVert={16}
            disabled={selectedDates.length === 0}
          />
          <button
            onClick={onClose}
            className="w-full bg-white border border-gray-300 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default DatePickerModal;
