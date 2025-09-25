import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    dashboard: 'Dashboard',
    content: 'Content',
    articles: 'Articles',
    media: 'Media',
    languages: 'Languages',
    settings: 'Settings',
    welcome: 'Welcome to Bhaktirasamrta',
    contentOverview: 'Content Overview',
    totalArticles: 'Total Articles',
    recentActivity: 'Recent Activity',
    quickActions: 'Quick Actions',
    statistics: 'Statistics',
    createNewArticle: 'Create New Article',
    uploadMedia: 'Upload Media'
  },
  hi: {
    dashboard: 'डैशबोर्ड',
    content: 'सामग्री',
    articles: 'लेख',
    media: 'मीडिया',
    languages: 'भाषाएं',
    settings: 'सेटिंग्स',
    welcome: 'भक्तिरसामृत में आपका स्वागत है',
    contentOverview: 'सामग्री सिंहावलोकन',
    totalArticles: 'कुल लेख',
    recentActivity: 'हाल की गतिविधि',
    quickActions: 'त्वरित कार्य',
    statistics: 'सांख्यिकी',
    createNewArticle: 'नया लेख बनाएं',
    uploadMedia: 'मीडिया अपलोड करें'
  },
  aw: {
    dashboard: 'डैशबोर्ड',
    content: 'सामान',
    articles: 'लेख',
    media: 'मीडिया',
    languages: 'भाषा',
    settings: 'सेटिंग',
    welcome: 'भक्तिरसामृत में आपन के स्वागत बा',
    contentOverview: 'सामान के झलक',
    totalArticles: 'कुल लेख',
    recentActivity: 'हाल के काम',
    quickActions: 'जल्दी काम',
    statistics: 'गिनती',
    createNewArticle: 'नया लेख बनावs',
    uploadMedia: 'मीडिया चढ़ावs'
  },
  sa: {
    dashboard: 'सूचनापट्टम्',
    content: 'विषयः',
    articles: 'लेखाः',
    media: 'माध्यमम्',
    languages: 'भाषाः',
    settings: 'सेटिङ्गाः',
    welcome: 'भक्तिरसामृते स्वागतम्',
    contentOverview: 'विषयावलोकनम्',
    totalArticles: 'कुल लेखाः',
    recentActivity: 'नूतन गतिविधिः',
    quickActions: 'द्रुत कार्याणि',
    statistics: 'सांख्यिकी',
    createNewArticle: 'नूतन लेख रचयतु',
    uploadMedia: 'माध्यम उत्तोलयतु'
  }
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const t = (key) => {
    return translations[currentLanguage][key] || translations.en[key] || key;
  };

  const changeLanguage = (language) => {
    setCurrentLanguage(language);
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};