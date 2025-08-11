import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useLanguage, Language } from '../contexts/LanguageContext';

const languages: Record<Language, { name: string; nativeName: string; flag: string }> = {
  en: { name: 'English', nativeName: 'English', flag: '🇺🇸' },
  es: { name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  zh: { name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  hi: { name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  ar: { name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  fr: { name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  pt: { name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷' },
  de: { name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  ko: { name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
  ja: { name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
};

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, isRTL } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsOpen(false);
  };

  const currentLanguage = languages[language];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-2 px-4 py-3 text-sm font-semibold text-white bg-slate-800/90 backdrop-blur-sm border border-slate-600/50 rounded-xl hover:bg-slate-700/95 hover:border-slate-500/60 focus:outline-none focus:ring-4 focus:ring-blue-400/60 focus:ring-offset-2 transition-all duration-300 shadow-lg hover:shadow-xl ${
          isRTL ? 'space-x-reverse' : ''
        }`}
      >
        <Globe size={18} className="text-white" />
        <span className="hidden sm:inline">{currentLanguage.flag}</span>
        <span className="hidden md:inline text-white font-medium">{currentLanguage.nativeName}</span>
        <ChevronDown size={16} className={`transition-transform text-white ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className={`absolute top-full mt-2 w-52 bg-white/98 backdrop-blur-sm border border-slate-300/60 rounded-xl shadow-2xl z-50 max-h-80 overflow-y-auto ${
          isRTL ? 'left-0' : 'right-0'
        }`}>
          <div className="py-1">
            {Object.entries(languages).map(([code, lang]) => (
              <button
                key={code}
                onClick={() => handleLanguageChange(code as Language)}
                className={`w-full flex items-center px-4 py-2 text-sm text-left hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition-colors ${
                  language === code ? 'bg-blue-100/80 text-blue-800 font-semibold' : 'text-gray-700 hover:text-gray-900'
                } ${isRTL ? 'text-right space-x-reverse' : ''}`}
              >
                <span className="mr-3">{lang.flag}</span>
                <div className="flex flex-col">
                  <span className="font-medium">{lang.nativeName}</span>
                  <span className="text-xs text-gray-500">{lang.name}</span>
                </div>
                {language === code && (
                  <div className={`w-2 h-2 bg-blue-500 rounded-full ${isRTL ? 'mr-auto' : 'ml-auto'}`} />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};