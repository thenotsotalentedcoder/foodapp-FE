import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import useSideBackground from '../../hooks/useSideBackground';
import HomeButton from '../../components/common/HomeButton';

const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

const sections = [
  {
    title: '1. Introduction',
    content: [
      'These Terms & Conditions ("Terms") govern your use of the Taste Food mobile application, website, and related services ("Services").',
      'By using our Services, you agree to be bound by these Terms and our Privacy Policy.',
      'If you do not agree, you must not use our Services.',
    ],
  },
  {
    title: '2. Services Provided',
    content: [
      'Taste Food is a food delivery platform that connects customers with restaurants and delivery partners.',
      'We act only as an intermediary between you and the restaurant/delivery partner.',
      'We are not responsible for the preparation, quality, or safety of food provided by restaurants.',
    ],
  },
  {
    title: '3. Eligibility',
    content: [
      'You must be at least 18 years old to use our Services.',
      'By creating an account, you confirm that the information provided is accurate and complete.',
    ],
  },
  {
    title: '4. Orders & Payments',
    content: [
      'Prices displayed in the app are set by restaurants and may include applicable taxes and delivery fees.',
      'You agree to pay the full amount for any order placed through our platform.',
      'Payments can be made through: credit/debit cards, digital wallets, or cash on delivery (where available).',
      'Once an order is placed, cancellations or refunds are subject to the restaurant\'s and our refund policy.',
    ],
  },
  {
    title: '5. Delivery',
    content: [
      'Delivery times are estimates and may vary due to traffic, weather, or restaurant delays.',
      'You are responsible for providing the correct delivery address and being available to receive the order.',
      'If you are unreachable, the delivery may be canceled, and you may still be charged.',
    ],
  },
  {
    title: '6. User Responsibilities',
    content: [
      'By using our Services, you agree to not misuse the platform for fraudulent or unlawful purposes.',
      'You agree to respect delivery partners and restaurant staff.',
      'You agree not to interfere with the security or functionality of the app.',
    ],
  },
  {
    title: '7. Refunds & Cancellations',
    content: [
      'Refunds are considered only for: wrong orders, missing items, or severely delayed orders.',
      'All refunds are subject to review.',
      'Refund method may include wallet credit, bank transfer, or original payment method.',
    ],
  },
  {
    title: '8. Intellectual Property',
    content: [
      'All content, trademarks, and designs on Taste Food belong to us or our partners.',
      'You may not copy, modify, or distribute our content without permission.',
    ],
  },
  {
    title: '9. Limitation of Liability',
    content: [
      'We are not liable for the quality, taste, or safety of food delivered by restaurants.',
      'We are not responsible for delays, damages, or losses caused by circumstances beyond our control.',
      'To the fullest extent permitted by law, our liability is limited to the amount paid for the specific order.',
    ],
  },
  {
    title: '10. Termination',
    content: [
      'We may suspend or terminate your account if you violate these Terms, misuse the app, or engage in fraudulent activities.',
    ],
  },
  {
    title: '11. Changes to Terms',
    content: [
      'We may update these Terms from time to time.',
      'Changes become effective once posted in the app.',
      'Continued use of our Services means acceptance of the updated Terms.',
    ],
  },
  {
    title: '12. Governing Law',
    content: [
      'These Terms are governed by the laws of Canada.',
      'Any disputes will be subject to the exclusive jurisdiction of the courts in Canada.',
    ],
  },
];

const TermsScreen = () => {
  useSideBackground();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4 hover:bg-gray-100 p-2 rounded-full transition-colors">
            <FiArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">Terms & Conditions</h1>
        </div>
        <HomeButton />
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 pb-12">
        {/* Header card */}
        <div className="bg-white rounded-2xl p-6 mb-5 shadow-sm">
          <h2 className="text-2xl font-black text-primary mb-1">Terms & Conditions</h2>
          <p className="text-gray-400 text-sm mb-4">Last Updated: {today}</p>
          <p className="text-gray-600 text-sm leading-relaxed">
            Welcome to Taste Food! By downloading, accessing, or using our app and services, you agree to comply with the following Terms & Conditions. Please read them carefully before using our platform.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {sections.map((section) => (
            <div key={section.title} className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-3 text-base">{section.title}</h3>
              <ul className="space-y-2">
                {section.content.map((line, i) => (
                  <li key={i} className="text-gray-600 text-sm leading-relaxed flex gap-2">
                    <span className="text-primary mt-1 flex-shrink-0">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm mt-4">
          <h3 className="font-bold text-gray-800 mb-3">13. Contact Us</h3>
          <p className="text-gray-600 text-sm mb-2">If you have any questions or concerns, please contact us at:</p>
          <p className="text-sm text-gray-700">
            <span className="font-semibold">Email: </span>
            <a href="mailto:support@tastefood.com" className="text-primary underline">support@tastefood.com</a>
          </p>
          <p className="text-sm text-gray-700 mt-1">
            <span className="font-semibold">Phone: </span>[Insert Number]
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsScreen;
