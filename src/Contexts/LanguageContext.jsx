// LanguageContext.js
import { createContext, useContext, useState, useEffect } from "react";
import i18n from "../i18n";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('i18nextLng') || i18n.language || 'en';
  });
  
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const changeLanguage = async (newLang) => {
    try {
      await i18n.changeLanguage(newLang);
      setLang(newLang);
      localStorage.setItem('i18nextLng', newLang);
      document.documentElement.lang = newLang;
      document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
      document.body.dir = newLang === "ar" ? "rtl" : "ltr";
      
      setRefreshTrigger(prev => prev + 1);
      
      return true;
    } catch (error) {
      console.error('Language change failed:', error);
      return false;
    }
  };

  useEffect(() => {
    const savedLang = localStorage.getItem('i18nextLng') || 'en';
    if (savedLang !== i18n.language) {
      changeLanguage(savedLang);
    }
    
    document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
    document.body.dir = savedLang === "ar" ? "rtl" : "ltr";
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, refreshTrigger }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);