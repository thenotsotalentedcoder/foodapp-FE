import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiStar } from 'react-icons/fi';
import useSideBackground from '../../hooks/useSideBackground';
import HomeButton from '../../components/common/HomeButton';

const RateUsScreen = () => {
  useSideBackground();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleStarClick = (starRating) => {
    setRating(starRating);
  };

  const handleSubmit = () => {
    if (rating > 0) {
      setSubmitted(true);
      // Here you would typically send the rating to your backend
      setTimeout(() => {
        navigate('/');
      }, 2000);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center px-6">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-dark mb-2">Thank You!</h2>
          <p className="text-gray-600 mb-4">
            Your feedback helps us improve our service.
          </p>
          <div className="flex justify-center mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <FiStar
                key={star}
                className={`w-6 h-6 mx-1 ${
                  star <= rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4">
            <FiArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">Rate Us</h1>
        </div>
        <HomeButton />
      </div>

      <div className="max-w-2xl mx-auto p-6">
        {/* Rating Section */}
        <div className="bg-white rounded-xl p-8 shadow-sm text-center">
          <div className="mb-6">
            <div className="text-6xl mb-4">🍽️</div>
            <h2 className="text-2xl font-bold text-dark mb-2">How was your experience?</h2>
            <p className="text-gray-600">
              Your feedback helps us serve you better
            </p>
          </div>

          {/* Star Rating */}
          <div className="flex justify-center mb-8">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => handleStarClick(star)}
                className="mx-2 transition-transform hover:scale-110"
              >
                <FiStar
                  className={`w-10 h-10 ${
                    star <= rating 
                      ? 'text-yellow-500 fill-current' 
                      : 'text-gray-300 hover:text-yellow-400'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Rating Labels */}
          {rating > 0 && (
            <div className="mb-6">
              <p className="text-lg font-semibold text-primary">
                {rating === 1 && "Poor"}
                {rating === 2 && "Fair"}
                {rating === 3 && "Good"}
                {rating === 4 && "Very Good"}
                {rating === 5 && "Excellent"}
              </p>
            </div>
          )}

          {/* Feedback Text Area */}
          <div className="mb-6">
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Tell us more about your experience (optional)"
              className="w-full p-4 border border-gray-300 rounded-xl resize-none h-24 focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={rating === 0}
            className={`w-full py-4 rounded-xl font-semibold text-lg transition-colors ${
              rating > 0
                ? 'bg-primary text-white hover:bg-primary-dark'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Submit Rating
          </button>
        </div>

        {/* Additional Options */}
        <div className="mt-6 space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-2">Share with Friends</h3>
            <p className="text-gray-600 text-sm mb-3">
              Love our app? Share it with your friends and family!
            </p>
            <button className="text-primary font-medium">
              Share App
            </button>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-2">Suggest a Feature</h3>
            <p className="text-gray-600 text-sm mb-3">
              Have an idea to make our app better? We'd love to hear it!
            </p>
            <button className="text-primary font-medium">
              Send Suggestion
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RateUsScreen;