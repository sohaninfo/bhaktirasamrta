import React from 'react';
import Sidebar from './Sidebar';
import LanguageSelector from './LanguageSelector';
import './Layout.css';

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <LanguageSelector />
        {children}
      </div>
    </div>
  );
};

export default Layout;