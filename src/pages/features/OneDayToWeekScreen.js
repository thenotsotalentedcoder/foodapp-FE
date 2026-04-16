import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import useSideBackground from '../../hooks/useSideBackground';

import HomeButton from '../../components/common/HomeButton';

const OneDayToWeekScreen = () => {
  const navigate = useNavigate();
  useSideBackground();
  const { scheduledDates, setScheduledDatesInContext } = useCart();
  const [selectedDates, setSelectedDates] = useState(() =>
    scheduledDates.length > 0 ? [...scheduledDates] : []
  );

  const generateCalendarDates = () => {
    const dates = [];
    const daysOfWeek = ['WED', 'THU', 'FRI', 'SAT', 'SUN', 'MON', 'TUE'];
    const janDates = [28, 29, 30, 31];
    const febDates = [1, 2, 3];
    
    janDates.forEach((date, index) => {
      dates.push({
        date,
        day: daysOfWeek[index],
        month: 'Jan',
        isSelected: selectedDates.includes(date)
      });
    });
    
    febDates.forEach((date, index) => {
      dates.push({
        date,
        day: daysOfWeek[index + 4],
        month: 'Feb',
        isSelected: selectedDates.includes(date)
      });
    });
    
    return dates;
  };

  const calendarDates = generateCalendarDates();

  const toggleDate = (date) => {
    setSelectedDates(prev => 
      prev.includes(date) 
        ? prev.filter(d => d !== date)
        : [...prev, date]
    );
  };

  const handleConfirm = () => {
    setScheduledDatesInContext(selectedDates);
    navigate('/', { state: { scheduledDates: selectedDates } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4">
            <FiArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">1 day to week</h1>
        </div>
        <HomeButton />
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="text-center mb-8">
          <h2 className="text-lg font-semibold text-gray-800">Jan 2026 - Feb 2026</h2>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-8">
          {calendarDates.map((dateObj, index) => (
            <div key={index} className="flex flex-col items-center">
              <span className="text-xs text-gray-500 mb-2 font-medium">
                {dateObj.day}
              </span>
              <button
                onClick={() => toggleDate(dateObj.date)}
                className={`w-12 h-16 rounded-2xl flex items-center justify-center text-lg font-semibold transition-colors ${
                  dateObj.isSelected
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                {dateObj.date}
              </button>
            </div>
          ))}
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Selected Dates</h3>
          <div className="space-y-4">
            {selectedDates.map((date) => {
              const dateObj = calendarDates.find(d => d.date === date);
              return (
                <div key={date} className="flex items-center">
                  <div className="text-3xl font-bold text-primary mr-4">
                    {date}
                  </div>
                  <div className="text-gray-600">
                    {dateObj?.day}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleConfirm}
          className="w-full bg-primary text-white py-4 rounded-2xl font-semibold text-lg"
        >
          Confirm
        </button>
      </div>
    </div>
  );
};

export default OneDayToWeekScreen;