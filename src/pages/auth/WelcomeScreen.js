import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import CustomButton from '../../components/common/CustomButton';
import { images, colors } from '../../styles/theme';

/**
 * WelcomeScreen matching Flutter's welcome_screen.dart
 * Carousel/Slider with introductory images and text
 */
const WelcomeScreen = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Content matching Flutter's titleContent
  const slides = [
    {
      title: "Craving something? We've got you covered!",
      image: images.welcome1,
    },
    {
      title: "Order now, enjoy every bite!",
      image: images.welcome2,
    },
    {
      title: "Hot meals, fresh deals!",
      image: images.welcome3,
    }
  ];

  const bodyContent = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.";

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate('/signin');
    }
  };

  return (
    <div className="min-h-screen bg-primary flex flex-col p-6">
      {/* Logo Text */}
      <div className="text-center pt-8 pb-6">
        <h1 className="text-7xl font-black text-white italic tracking-tight" style={{ fontFamily: 'Urbanist, sans-serif' }}>
          Taste
        </h1>
      </div>

      {/* Carousel Container */}
      <div className="flex-1 flex flex-col">
        {/* Image */}
        <div className="flex justify-center mb-6">
          <img
            src={slides[currentSlide].image}
            alt={`Welcome ${currentSlide + 1}`}
            className="w-full max-w-sm h-auto object-contain"
            style={{ maxHeight: '280px' }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-white text-center mb-4 px-4">
          {slides[currentSlide].title}
        </h2>

        {/* Body Text */}
        <p className="text-sm text-white/90 text-center leading-relaxed px-4 mb-8">
          {bodyContent}
        </p>
      </div>

      {/* Bottom Section */}
      <div className="pb-4">
        {/* Next Button */}
        <CustomButton
          text="Next"
          onClick={nextSlide}
          fullWidth
          backgroundColor={colors.background}
          textColor={colors.primary}
          textBold
          paddingVert={16}
          icon={<FiChevronRight className="w-5 h-5" />}
          iconPosition="right"
        />

        {/* Page Indicator - Right aligned like Flutter */}
        <div className="flex justify-end gap-1.5 mt-6 pr-2">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'w-6 bg-white' 
                  : 'w-2 bg-dark/60'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
