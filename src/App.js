import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { LocationProvider } from './context/LocationContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import PageTransition from './components/common/PageTransition';
import { AddressProvider } from './context/AddressContext';

import LandingPage from './pages/landing/LandingPage';
import SignInScreen from './pages/auth/SignInScreen';
import SignInWithPasswordScreen from './pages/auth/SignInWithPasswordScreen';
import SignUpScreen from './pages/auth/SignUpScreen';
import OTPVerificationScreen from './pages/auth/OTPVerificationScreen';
import LocationSetupScreen from './pages/auth/LocationSetupScreen';
import HomeScreen from './pages/home/HomeScreen';
import CartScreen from './pages/cart/CartScreen';
import ProfileScreen from './pages/profile/ProfileScreen';
import RestaurantDetailScreen from './pages/restaurant/RestaurantDetailScreen';
import CheckoutScreen from './pages/checkout/CheckoutScreen';
import EditProfileScreen from './pages/profile/EditProfileScreen';
import MyOrdersScreen from './pages/orders/MyOrdersScreen';
import CuisinesScreen from './pages/cuisines/CuisinesScreen';
import CuisineDetailScreen from './pages/cuisines/CuisineDetailScreen';
import CountriesScreen from './pages/countries/CountriesScreen';
import CountryDetailScreen from './pages/countries/CountryDetailScreen';
import OneDayToWeekScreen from './pages/features/OneDayToWeekScreen';
import DollarFoodScreen from './pages/features/DollarFoodScreen';
import MostTastyScreen from './pages/features/MostTastyScreen';
import ScheduledCartEditScreen from './pages/features/ScheduledCartEditScreen';
import HelpScreen from './pages/help/HelpScreen';
import TermsScreen from './pages/terms/TermsScreen';
import RateUsScreen from './pages/rate/RateUsScreen';
import PrivacyScreen from './pages/privacy/PrivacyScreen';
import ReportProblemScreen from './pages/report/ReportProblemScreen';

import './index.css';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><LandingPage /></PageTransition>} />

        <Route path="/signin" element={<PageTransition><SignInScreen /></PageTransition>} />
        <Route path="/signin-password" element={<PageTransition><SignInWithPasswordScreen /></PageTransition>} />
        <Route path="/signup" element={<PageTransition><SignUpScreen /></PageTransition>} />
        <Route path="/otp-verification" element={<PageTransition><OTPVerificationScreen /></PageTransition>} />
        <Route path="/location-setup" element={<PageTransition><LocationSetupScreen /></PageTransition>} />

        <Route path="/home" element={<PageTransition><HomeScreen /></PageTransition>} />
        <Route path="/cart" element={<PageTransition><CartScreen /></PageTransition>} />
        <Route path="/profile" element={<PageTransition><ProtectedRoute><ProfileScreen /></ProtectedRoute></PageTransition>} />

        <Route path="/restaurant/:id" element={<PageTransition><RestaurantDetailScreen /></PageTransition>} />
        <Route path="/checkout" element={<PageTransition><ProtectedRoute><CheckoutScreen /></ProtectedRoute></PageTransition>} />

        <Route path="/edit-profile" element={<PageTransition><ProtectedRoute><EditProfileScreen /></ProtectedRoute></PageTransition>} />
        <Route path="/my-orders" element={<PageTransition><ProtectedRoute><MyOrdersScreen /></ProtectedRoute></PageTransition>} />

        <Route path="/cuisines" element={<PageTransition><CuisinesScreen /></PageTransition>} />
        <Route path="/cuisine/:cuisineName" element={<PageTransition><CuisineDetailScreen /></PageTransition>} />
        <Route path="/countries" element={<PageTransition><CountriesScreen /></PageTransition>} />
        <Route path="/country/:countryName" element={<PageTransition><CountryDetailScreen /></PageTransition>} />

        <Route path="/one-day-to-week" element={<PageTransition><OneDayToWeekScreen /></PageTransition>} />
        <Route path="/scheduled-cart/:dateKey" element={<PageTransition><ScheduledCartEditScreen /></PageTransition>} />
        <Route path="/dollar-food" element={<PageTransition><DollarFoodScreen /></PageTransition>} />
        <Route path="/most-tasty" element={<PageTransition><MostTastyScreen /></PageTransition>} />

        <Route path="/help" element={<PageTransition><HelpScreen /></PageTransition>} />
        <Route path="/terms" element={<PageTransition><TermsScreen /></PageTransition>} />
        <Route path="/rate-us" element={<PageTransition><RateUsScreen /></PageTransition>} />
        <Route path="/privacy" element={<PageTransition><PrivacyScreen /></PageTransition>} />
        <Route path="/report-problem" element={<PageTransition><ReportProblemScreen /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <LocationProvider>
          <ToastProvider>
            <div className="mobile-container">
              <AddressProvider>
                <AnimatedRoutes />
              </AddressProvider>
            </div>
          </ToastProvider>
        </LocationProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
