
import React from 'react';
import { Language } from '../types';

interface LanguageSwitcherProps {
  currentLang: Language;
  onSwitch: (lang: Language) => void;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ currentLang, onSwitch }) => {
  return (
    <div className="flex items-center space-x-1 bg-white/50 backdrop-blur rounded-full p-1 border border-slate-200 shadow-sm">
      <button
        onClick={() => onSwitch('de')}
        className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
          currentLang === 'de' ? 'bg-isi-orange text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
        }`}
      >
        DE
      </button>
      <button
        onClick={() => onSwitch('en')}
        className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
          currentLang === 'en' ? 'bg-isi-purple text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
        }`}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;
