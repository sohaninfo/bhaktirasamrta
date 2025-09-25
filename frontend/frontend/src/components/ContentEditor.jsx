import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './ContentEditor.css';

const ContentEditor = () => {
  const { t } = useLanguage();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [language, setLanguage] = useState('en');

  const handleSave = () => {
    console.log('Saving content:', { title, content, language });
  };

  return (
    <div className="content-editor">
      <h2>{t('createNewArticle')}</h2>
      <div className="editor-form">
        <div className="form-group">
          <label>Language:</label>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="aw">अवधी</option>
            <option value="sa">संस्कृत</option>
          </select>
        </div>
        <div className="form-group">
          <label>Title:</label>
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter article title"
          />
        </div>
        <div className="form-group">
          <label>Content:</label>
          <textarea 
            value={content} 
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your content here..."
            rows={10}
          />
        </div>
        <button className="save-btn" onClick={handleSave}>
          Save Article
        </button>
      </div>
    </div>
  );
};

export default ContentEditor;