import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import useSideBackground from '../../hooks/useSideBackground';

import HomeButton from '../../components/common/HomeButton';

const HelpScreen = () => {
  useSideBackground();
  const navigate = useNavigate();
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqs = [
    {
      question: 'How do I place an order?',
      answer: 'Browse restaurants, select items, add to cart, and proceed to checkout. Follow the payment process to complete your order.'
    },
    {
      question: 'What are the delivery charges?',
      answer: 'Delivery charges vary by restaurant and distance. You can see the exact delivery fee before placing your order.'
    },
    {
      question: 'How long does delivery take?',
      answer: 'Delivery times typically range from 15-45 minutes depending on the restaurant and your location.'
    },
    {
      question: 'Can I track my order?',
      answer: 'Yes, you can track your order status in the "My Orders" section of your profile.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept credit cards, debit cards, and cash on delivery.'
    },
    {
      question: 'How do I cancel an order?',
      answer: 'You can cancel orders within 5 minutes of placing them. Go to "My Orders" and select cancel.'
    }
  ];

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4">
            <FiArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">FAQs & Help Center</h1>
        </div>
        <HomeButton />
      </div>

      <div className="max-w-2xl mx-auto p-4">
        {/* Report Problem */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Need Help?</h2>
          <p className="text-gray-600 mb-4">
            Having an issue? Report it and our team will help you resolve it.
          </p>
          <button 
            onClick={() => navigate('/report-problem')}
            className="w-full bg-red-500 text-white py-3 rounded-xl font-semibold"
          >
            Report a Problem
          </button>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold">Frequently Asked Questions</h2>
          </div>
          
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-100 last:border-b-0">
              <button
                onClick={() => toggleFaq(index)}
                className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50"
              >
                <span className="font-medium">{faq.question}</span>
                {expandedFaq === index ? (
                  <FiChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <FiChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>
              
              {expandedFaq === index && (
                <div className="px-4 pb-4">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HelpScreen;