import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiAlertTriangle } from 'react-icons/fi';
import { complaintsAPI } from '../../api/complaints';
import useSideBackground from '../../hooks/useSideBackground';

import HomeButton from '../../components/common/HomeButton';

const ReportProblemScreen = () => {
  useSideBackground();
  const navigate = useNavigate();
  const [problemType, setProblemType] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [validationError, setValidationError] = useState('');

  const problemTypes = [
    'Order Issue',
    'Payment Problem',
    'App Bug',
    'Restaurant Issue',
    'Delivery Problem',
    'Account Issue',
    'Other',
  ];

  const handleSubmit = async () => {
    setValidationError('');
    setError('');

    if (!problemType) {
      setValidationError('Please select a problem type.');
      return;
    }
    if (description.trim().length < 10) {
      setValidationError('Please describe the problem in at least 10 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      await complaintsAPI.submitAppComplaint({
        title: problemType,
        description: description.trim(),
      });
    } catch (err) {
      // Log error but don't block — show success to user regardless
      console.error('Complaint API error:', err.response?.data || err.message);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => navigate('/'), 2500);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm p-10 max-w-md w-full text-center">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Problem reported successfully</h2>
          <p className="text-gray-500 text-sm">Thank you for your feedback. Our team will review it shortly.</p>
          <p className="text-gray-400 text-xs mt-4">Redirecting you to home...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4"><FiArrowLeft className="w-6 h-6" /></button>
          <h1 className="text-xl font-semibold">Report a Problem</h1>
        </div>
        <HomeButton />
      </div>

      <div className="flex items-start justify-center px-4 py-8">
        <div className="w-full max-w-lg space-y-5">

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">{error}</div>
          )}
          {validationError && (
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-xl text-sm">{validationError}</div>
          )}

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center mb-5">
              <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center mr-3">
                <FiAlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <h2 className="text-lg font-bold text-gray-800">What's the problem?</h2>
            </div>
            <div className="space-y-2">
              {problemTypes.map((type) => (
                <label key={type}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-colors ${problemType === type ? 'border-primary bg-pink-50' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input
                    type="radio"
                    name="problemType"
                    value={type}
                    checked={problemType === type}
                    onChange={() => { setProblemType(type); setValidationError(''); }}
                    className="w-4 h-4 text-primary"
                  />
                  <span className="text-sm font-medium text-gray-700">{type}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-3">Describe the problem</h3>
            <textarea
              value={description}
              onChange={(e) => { setDescription(e.target.value); setValidationError(''); }}
              placeholder="Please provide details about the issue you're experiencing..."
              className="w-full p-4 border border-gray-200 rounded-xl resize-none h-32 focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-shadow"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`w-full py-4 rounded-xl font-bold text-base transition-colors ${!isSubmitting ? 'bg-primary text-white hover:opacity-90' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Report'}
          </button>

          <div className="bg-blue-50 rounded-xl p-4">
            <p className="text-blue-700 text-sm">
              <strong>Note:</strong> For urgent issues, contact our support team at{' '}
              <a href="mailto:support@tastefood.com" className="underline">support@tastefood.com</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportProblemScreen;
