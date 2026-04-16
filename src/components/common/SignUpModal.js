import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 25 },
  },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2 } },
};

const SignUpModal = ({ onClose }) => {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-3xl p-8 w-full max-w-md relative shadow-modal"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">
            <FiX className="w-6 h-6" />
          </button>

          <div className="text-center mb-6">
            <h1 className="text-5xl font-black text-primary italic mb-3" style={{ fontFamily: 'Urbanist, sans-serif' }}>Taste</h1>
            <h2 className="text-xl font-bold text-gray-900">Download the App</h2>
            <p className="text-sm text-gray-500 mt-1">Scan the QR code or tap a link below</p>
          </div>

          {/* QR Code */}
          <div className="flex justify-center mb-6">
            <div className="w-44 h-44 bg-white rounded-2xl border-2 border-gray-200 flex flex-col items-center justify-center p-3">
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Top-left finder pattern */}
                <rect x="4" y="4" width="34" height="34" rx="4" fill="#111"/>
                <rect x="9" y="9" width="24" height="24" rx="2" fill="white"/>
                <rect x="14" y="14" width="14" height="14" rx="1" fill="#111"/>
                {/* Top-right finder pattern */}
                <rect x="82" y="4" width="34" height="34" rx="4" fill="#111"/>
                <rect x="87" y="9" width="24" height="24" rx="2" fill="white"/>
                <rect x="92" y="14" width="14" height="14" rx="1" fill="#111"/>
                {/* Bottom-left finder pattern */}
                <rect x="4" y="82" width="34" height="34" rx="4" fill="#111"/>
                <rect x="9" y="87" width="24" height="24" rx="2" fill="white"/>
                <rect x="14" y="92" width="14" height="14" rx="1" fill="#111"/>
                {/* Data modules */}
                <rect x="46" y="4" width="7" height="7" rx="1" fill="#111"/>
                <rect x="57" y="4" width="7" height="7" rx="1" fill="#111"/>
                <rect x="68" y="4" width="7" height="7" rx="1" fill="#111"/>
                <rect x="46" y="15" width="7" height="7" rx="1" fill="#111"/>
                <rect x="57" y="15" width="7" height="7" rx="1" fill="#111"/>
                <rect x="46" y="26" width="7" height="7" rx="1" fill="#111"/>
                <rect x="68" y="26" width="7" height="7" rx="1" fill="#111"/>
                <rect x="4" y="46" width="7" height="7" rx="1" fill="#111"/>
                <rect x="15" y="46" width="7" height="7" rx="1" fill="#111"/>
                <rect x="26" y="46" width="7" height="7" rx="1" fill="#111"/>
                <rect x="4" y="57" width="7" height="7" rx="1" fill="#111"/>
                <rect x="26" y="57" width="7" height="7" rx="1" fill="#111"/>
                <rect x="4" y="68" width="7" height="7" rx="1" fill="#111"/>
                <rect x="15" y="68" width="7" height="7" rx="1" fill="#111"/>
                <rect x="46" y="46" width="7" height="7" rx="1" fill="#111"/>
                <rect x="57" y="46" width="7" height="7" rx="1" fill="#111"/>
                <rect x="68" y="46" width="7" height="7" rx="1" fill="#111"/>
                <rect x="79" y="46" width="7" height="7" rx="1" fill="#111"/>
                <rect x="46" y="57" width="7" height="7" rx="1" fill="#111"/>
                <rect x="68" y="57" width="7" height="7" rx="1" fill="#111"/>
                <rect x="79" y="57" width="7" height="7" rx="1" fill="#111"/>
                <rect x="57" y="68" width="7" height="7" rx="1" fill="#111"/>
                <rect x="79" y="68" width="7" height="7" rx="1" fill="#111"/>
                <rect x="46" y="79" width="7" height="7" rx="1" fill="#111"/>
                <rect x="57" y="79" width="7" height="7" rx="1" fill="#111"/>
                <rect x="79" y="79" width="7" height="7" rx="1" fill="#111"/>
                <rect x="46" y="90" width="7" height="7" rx="1" fill="#111"/>
                <rect x="68" y="90" width="7" height="7" rx="1" fill="#111"/>
                <rect x="57" y="101" width="7" height="7" rx="1" fill="#111"/>
                <rect x="79" y="101" width="7" height="7" rx="1" fill="#111"/>
                <rect x="90" y="46" width="7" height="7" rx="1" fill="#111"/>
                <rect x="101" y="46" width="7" height="7" rx="1" fill="#111"/>
                <rect x="90" y="57" width="7" height="7" rx="1" fill="#111"/>
                <rect x="101" y="68" width="7" height="7" rx="1" fill="#111"/>
                <rect x="90" y="79" width="7" height="7" rx="1" fill="#111"/>
                <rect x="101" y="90" width="7" height="7" rx="1" fill="#111"/>
                <rect x="90" y="101" width="7" height="7" rx="1" fill="#111"/>
              </svg>
              <p className="text-xs text-gray-400 mt-1">Scan to download</p>
            </div>
          </div>

          {/* App Store Buttons */}
          <div className="flex flex-col gap-3">
            {/* Google Play */}
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 px-5 py-3 bg-white border-2 border-gray-200 rounded-2xl hover:border-gray-400 hover:shadow-sm transition-all"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92z" fill="#EA4335"/>
                <path d="M16.958 8.658L5.126 2.03l8.666 8.666 3.166-2.038z" fill="#FBBC04"/>
                <path d="M20.192 10.392a1 1 0 010 1.216l-3.234 1.95-3.166-3.166 3.166-3.166 3.234 1.95.001.216z" fill="#4285F4"/>
                <path d="M5.126 21.97l11.832-6.628-3.166-3.166-8.666 8.666-.001.128z" fill="#34A853"/>
              </svg>
              <div>
                <p className="text-xs text-gray-400 leading-none tracking-wide">GET IT ON</p>
                <p className="text-base font-bold text-gray-900 leading-tight">Google Play</p>
              </div>
            </a>

            {/* Apple App Store */}
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 px-5 py-3 bg-white border-2 border-gray-200 rounded-2xl hover:border-gray-400 hover:shadow-sm transition-all"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#111" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div>
                <p className="text-xs text-gray-400 leading-none tracking-wide">DOWNLOAD ON THE</p>
                <p className="text-base font-bold text-gray-900 leading-tight">App Store</p>
              </div>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SignUpModal;
