/**
 * Theme constants matching Flutter app_colors.dart and text_theme.dart
 * Use these for consistency across the application
 */

export const colors = {
  // Primary brand colors
  primary: '#FA6698',         // rgba(250, 102, 152, 1)
  primaryDark: '#BF326F',     // rgba(191, 50, 111, 1)
  primaryLight: '#FFEEF4',    // Light pink for backgrounds
  
  // Background colors
  background: '#FFFFFF',
  backgroundGrey: '#F5F5F5',
  
  // Text colors
  textBlack: '#212121',
  textWhite: '#FFFFFF',
  textGrey: '#9E9E9E',
  
  // Input field colors
  textFieldBg: '#FAFAFA',
  textFieldFocusBg: 'rgba(250, 102, 152, 0.1)',
  
  // Functional colors
  success: '#4AAF57',
  error: '#F44336',
  warning: '#FF9800',
  
  // Shadow colors
  shadow: 'rgba(0, 0, 0, 0.08)',
  shadowDark: 'rgba(0, 0, 0, 0.12)',
  
  // Gradient colors
  gradientStart: '#02AEA4',
  gradientEnd: '#2DD0C6',
};

export const typography = {
  headlineLarge: {
    fontSize: '26px',
    fontWeight: 'bold',
    lineHeight: '1.2',
  },
  headlineMedium: {
    fontSize: '20px',
    fontWeight: 'bold',
    lineHeight: '1.3',
  },
  headlineSmall: {
    fontSize: '18px',
    fontWeight: 'bold',
    lineHeight: '1.3',
  },
  titleLarge: {
    fontSize: '16px',
    fontWeight: '700',
    lineHeight: '1.4',
  },
  titleMedium: {
    fontSize: '14px',
    fontWeight: '700',
    lineHeight: '1.4',
  },
  titleSmall: {
    fontSize: '12px',
    fontWeight: '700',
    lineHeight: '1.4',
  },
  bodyLarge: {
    fontSize: '16px',
    fontWeight: '400',
    lineHeight: '1.5',
  },
  bodyMedium: {
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '1.5',
  },
  bodySmall: {
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '1.5',
  },
  labelLarge: {
    fontSize: '16px',
    fontWeight: '400',
    lineHeight: '1.4',
  },
  labelMedium: {
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '1.4',
  },
  labelSmall: {
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '1.4',
  },
};

export const spacing = {
  tiny: '4px',
  small: '8px',
  normal: '16px',
  medium: '20px',
  large: '24px',
  xlarge: '32px',
  xxlarge: '48px',
};

export const borderRadius = {
  small: '8px',
  medium: '12px',
  large: '16px',
  xl: '18px',
  xxl: '24px',
  xxxl: '30px',
  full: '50px',
};

export const shadows = {
  card: '0 10px 20px rgba(0, 0, 0, 0.08)',
  cardHover: '0 15px 30px rgba(0, 0, 0, 0.12)',
  button: '0 4px 12px rgba(250, 102, 152, 0.3)',
  nav: '0 -2px 10px rgba(0, 0, 0, 0.05)',
  modal: '0 20px 40px rgba(0, 0, 0, 0.15)',
};

// Icon paths for easy reference
export const icons = {
  home: '/assets/icons/home.svg',
  cart: '/assets/icons/cart.svg',
  profile: '/assets/icons/profile.svg',
  location: '/assets/icons/location.svg',
  search: '/assets/icons/search.svg',
  countries: '/assets/icons/countries.svg',
  oneDayToWeek: '/assets/icons/one-day-to-week.svg',
  dollarFood: '/assets/icons/dollar-food.svg',
  offers: '/assets/icons/offers.svg',
  logout: '/assets/icons/logout.svg',
  privacy: '/assets/icons/privacy.svg',
  terms: '/assets/icons/terms.svg',
  rate: '/assets/icons/rate.svg',
  report: '/assets/icons/report.svg',
  help: '/assets/icons/help.svg',
  wallet: '/assets/icons/wallet.svg',
  heartFilled: '/assets/icons/heart_filled.svg',
  favorite: '/assets/icons/favorite.svg',
  delete: '/assets/icons/Delete.svg',
  right: '/assets/icons/right.svg',
  bagOutlined: '/assets/icons/Bag_outlined.svg',
  google: '/assets/icons/google.svg',
  facebook: '/assets/icons/fb.svg',
  apple: '/assets/icons/apple.svg',
  options: '/assets/icons/options.svg',
  tune: '/assets/icons/tune.svg',
};

// Image paths for easy reference
export const images = {
  logo: '/assets/images/logo.png',
  logoWhite: '/assets/images/logo_white.png',
  logoGreen: '/assets/images/logo_green.png',
  tasteLogo: '/assets/images/taste-app-home-logo.png',
  empty: '/assets/images/empty.png',
  avatar: '/assets/images/avatar.png',
  profileFrame: '/assets/images/profile_frame.png',
  welcome1: '/assets/images/welcome_1.png',
  welcome2: '/assets/images/welcome_2.png',
  welcome3: '/assets/images/welcome_3.png',
  loginFrame: '/assets/images/login_frame.png',
  successFrame: '/assets/images/success-frame.png',
  map: '/assets/images/map.png',
  // Food images
  pizza: '/assets/images/pizza.jpeg',
  burger: '/assets/images/burger.jpeg',
  biryani: '/assets/images/biryani.jpeg',
  chinese: '/assets/images/chinese.jpeg',
  // Offer images
  offer1: '/assets/images/offer1.jpeg',
  offer2: '/assets/images/offer2.jpeg',
  offer3: '/assets/images/offer3.jpeg',
};

export default {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  icons,
  images,
};
