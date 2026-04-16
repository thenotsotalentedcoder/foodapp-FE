import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { authAPI } from '../../api/auth';

const OTPVerificationScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const email = location.state?.email || '';
  const phone = location.state?.phone || '';

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleOtpChange = (index, value) => {
    if (value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 3) {
        document.getElementById(`otp-${index + 1}`).focus();
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpCode = otp.join('');
    if (otpCode.length !== 4) return;

    setIsLoading(true);
    setError('');
    try {
      await authAPI.verifyOTP(email, otpCode);
      navigate('/location-setup');
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;
    try {
      await authAPI.resendOTP(email);
      setTimer(60);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP.');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 px-6 py-12">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-dark mb-2">Verify Phone</h1>
          <p className="text-gray-600">
            Enter the 4-digit code sent to {phone || email}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex justify-center space-x-4">
            {otp.map((digit, index) => (
              <input key={index} id={`otp-${index}`} type="text" value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                className="w-16 h-16 text-center text-2xl font-bold border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent" maxLength="1" />
            ))}
          </div>

          <button type="submit" disabled={isLoading}
            className="w-full bg-primary text-white py-4 rounded-xl font-semibold text-lg shadow-lg disabled:opacity-50">
            {isLoading ? 'Verifying...' : 'Verify'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-600">
            Didn't receive code?{' '}
            {timer > 0 ? (
              <span className="text-gray-500">Resend in {timer}s</span>
            ) : (
              <button onClick={handleResend} className="text-primary font-semibold">Resend Code</button>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default OTPVerificationScreen;
