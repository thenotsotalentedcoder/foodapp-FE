import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiChevronLeft } from 'react-icons/fi';
import Icon from '../../components/common/Icon';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../styles/theme';

/**
 * SignInScreen matching Flutter's signInScreen.dart
 * Shows social sign-in options first, then password option
 */
const SignInScreen = () => {
  const navigate = useNavigate();

  const handleSocialSignIn = (provider) => {
    console.log(`Sign in with ${provider}`);
    // TODO: Implement social sign-in
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Back Button */}
      <div className="p-4">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center"
        >
          <FiChevronLeft className="w-6 h-6 text-dark" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 px-8 flex flex-col">
        {/* Logo */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black text-primary italic tracking-tight" style={{ fontFamily: 'Urbanist, sans-serif' }}>
            Taste
          </h1>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Title */}
        <h2 className="text-3xl font-bold text-dark text-center mb-8">
          Let's get started!
        </h2>

        {/* Social Sign-In Buttons */}
        <div className="space-y-4 mb-6">
          <SocialButton
            icon="facebook"
            text="Continue with Facebook"
            onClick={() => handleSocialSignIn('facebook')}
          />
          <SocialButton
            icon="google"
            text="Continue with Google"
            onClick={() => handleSocialSignIn('google')}
          />
          <SocialButton
            icon="apple"
            text="Continue with Apple"
            onClick={() => handleSocialSignIn('apple')}
          />
        </div>

        {/* Divider */}
        <div className="text-center py-4">
          <span className="text-grey-text font-semibold">or</span>
        </div>

        {/* Password Sign-In Button */}
        <div className="mb-8">
          <CustomButton
            text="Sign in with password"
            onClick={() => navigate('/signin-password')}
            fullWidth
            textBold
            paddingVert={16}
          />
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Sign Up Link */}
        <div className="text-center pb-8">
          <span className="text-grey-text text-sm">
            Don't have an account?{' '}
          </span>
          <Link to="/signup" className="text-primary font-semibold text-sm">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

/**
 * Social sign-in button component matching Flutter's SocialSignInButtons
 */
const SocialButton = ({ icon, text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-center gap-6 py-3 px-6 border border-gray-200 rounded-2xl hover:bg-grey/30 transition-colors"
    >
      <Icon name={icon} size={28} />
      <span className="text-dark font-bold text-sm">{text}</span>
    </button>
  );
};

export default SignInScreen;
