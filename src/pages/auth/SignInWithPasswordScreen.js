import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import CustomButton from '../../components/common/CustomButton';

const SignInWithPasswordScreen = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    try {
      await login(formData.email, formData.password);
      navigate('/home');
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
      setErrors({ general: msg });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
      </div>

      <div className="flex-1 px-6">
        <div className="flex justify-center mb-8">
          <h1 className="text-6xl font-black text-primary italic tracking-tight" style={{ fontFamily: 'Urbanist, sans-serif' }}>Taste</h1>
        </div>

        <h1 className="text-3xl font-bold text-dark mb-2">Login To Your Account</h1>
        <p className="text-grey-text mb-8">Enter your email and password to continue</p>

        {errors.general && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4">{errors.general}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <img src={`${process.env.PUBLIC_URL}/assets/icons/message.svg`} alt="Email" className="w-5 h-5" style={{ filter: 'brightness(0) saturate(100%) invert(70%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(95%) contrast(88%)' }} />
              </div>
              <input type="text" name="email" value={formData.email} onChange={handleChange} placeholder="Email"
                className={`w-full pl-12 pr-4 py-4 bg-light rounded-xl text-dark placeholder-grey-text focus:outline-none focus:ring-2 ${errors.email ? 'ring-2 ring-red-500' : 'focus:ring-primary/30'} focus:bg-primary-light/10`} />
            </div>
            {errors.email && <p className="text-red-500 text-sm mt-1 ml-1">{errors.email}</p>}
          </div>

          <div>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <img src={`${process.env.PUBLIC_URL}/assets/icons/password_hide.svg`} alt="Password" className="w-5 h-5" style={{ filter: 'brightness(0) saturate(100%) invert(70%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(95%) contrast(88%)' }} />
              </div>
              <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} placeholder="Password"
                className={`password-dots w-full pl-12 pr-12 py-4 bg-light rounded-xl text-dark placeholder-grey-text focus:outline-none focus:ring-2 ${errors.password ? 'ring-2 ring-red-500' : 'focus:ring-primary/30'} focus:bg-primary-light/10`} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2">
                {showPassword ? <FiEyeOff className="w-5 h-5 text-grey-text" /> : <FiEye className="w-5 h-5 text-grey-text" />}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-sm mt-1 ml-1">{errors.password}</p>}
          </div>

          <div className="flex items-center justify-center gap-2 py-2">
            <input type="checkbox" id="rememberMe" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-5 h-5 rounded border-grey-text text-primary focus:ring-primary" />
            <label htmlFor="rememberMe" className="text-dark font-medium">Remember me</label>
          </div>

          <CustomButton text="Sign In" onClick={handleSubmit} fullWidth textBold paddingVert={16} isLoading={isLoading} />
        </form>

        <div className="text-center mt-6">
          <Link to="/forgot-password" className="text-primary font-semibold">Forgot the password?</Link>
        </div>

        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-grey" />
          <span className="text-grey-text text-sm">or continue with</span>
          <div className="flex-1 h-px bg-grey" />
        </div>

        <div className="flex justify-center gap-4">
          <SocialIconButton icon="facebook" />
          <SocialIconButton icon="google" />
          <SocialIconButton icon="apple" />
        </div>

        <div className="text-center mt-8 pb-8">
          <span className="text-grey-text">Don't have an account? </span>
          <Link to="/signup" className="text-primary font-semibold">Sign Up</Link>
        </div>
      </div>
    </div>
  );
};

const SocialIconButton = ({ icon }) => {
  const iconSrc = `${process.env.PUBLIC_URL}/assets/icons/${icon === 'facebook' ? 'fb' : icon}.svg`;
  return (
    <button className="w-16 h-14 border border-gray-300 rounded-2xl flex items-center justify-center hover:bg-gray-100 transition-colors">
      <img src={iconSrc} alt={icon} className="w-7 h-7 object-contain" onError={(e) => { e.target.style.opacity = '0.3'; }} />
    </button>
  );
};

export default SignInWithPasswordScreen;
