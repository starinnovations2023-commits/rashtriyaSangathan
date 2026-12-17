'use client';

import { useState } from 'react';

const translations = {
  en: {
    heading: 'Welcome to my website',
    description: 'Click the button below to switch the language.',
    button: 'हिंदी में देखें',
  },
  hi: {
    heading: 'मेरी वेबसाइट पर आपका स्वागत है',
    description: 'भाषा बदलने के लिए नीचे दिए गए बटन पर क्लिक करें।',
    button: 'Switch to English',
  },
};

export default function LanguageToggle() {
  const [lang, setLang] = useState('en');

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  const t = translations[lang];

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={toggleLanguage} style={{ padding: '8px 16px', cursor: 'pointer' }}>
        {t.button}
      </button>

      <h1>{t.heading}</h1>
      <p>{t.description}</p>
    </div>
  );
}
