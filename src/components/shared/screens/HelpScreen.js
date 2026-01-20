import React from 'react';
import script from '../../../script';
import HomeConfirmPopup from '../popups/HomeConfirmPopup';

function HelpScreen({ onBack, language, onLanguageChange, onHomeClick, showHomeConfirmPopup, onConfirmHome, onCancelHome }) {
  return (
    <div className="dhl-screen">
      {/* Header - consistent across all screens */}
      <div className="dhl-screen-header">
        <button className="dhl-header-home-button" onClick={onHomeClick}>
          <img src="/Assets/home.png" alt="Home" className="dhl-header-icon" />
          <span>{script.getText(language, 'common.home')}</span>
        </button>
        <div style={{ marginLeft: 'auto' }}></div>
        <button className="dhl-header-help-button" style={{ opacity: 0.5, cursor: 'default' }}>
          <img src="/Assets/info.png" alt="Help" className="dhl-header-icon" />
          <span>{script.getText(language, 'common.help')}</span>
        </button>
        <div className="dhl-header-language">
          {Object.entries(script.languages).map(([key, lang]) => (
            <button
              key={key}
              className={`dhl-language-button ${language === key ? 'active' : ''}`}
              onClick={() => onLanguageChange(key)}
              title={lang.name}
            >
              {lang.flag}
            </button>
          ))}
        </div>
      </div>

      <div className="dhl-help-screen">
        <h1 className="dhl-help-title">{script.getText(language, 'help.title')}</h1>
        
        <h2 className="dhl-help-section-title">{script.getText(language, 'help.faqTitle')}</h2>
        <div className="dhl-help-faq-grid">
          <div className="dhl-help-faq-item">
            <p>{script.getText(language, 'help.faq1')}</p>
          </div>
          <div className="dhl-help-faq-item">
            <p>{script.getText(language, 'help.faq2')}</p>
          </div>
          <div className="dhl-help-faq-item">
            <p>{script.getText(language, 'help.faq3')}</p>
          </div>
          <div className="dhl-help-faq-item">
            <p>{script.getText(language, 'help.faq4')}</p>
          </div>
        </div>

        <div className="dhl-help-chat-support">
          <div className="dhl-help-chat-text-container">
            <p className="dhl-help-chat-title">{script.getText(language, 'help.chatSupportTitle')}</p>
            <p className="dhl-help-chat-url">{script.getText(language, 'help.chatSupportUrl')}</p>
          </div>
          <div className="dhl-help-qr-container">
            <img src="/Assets/paketstationfinder.png" alt="QR Code" className="dhl-help-qr-code" />
          </div>
        </div>
      </div>

      {/* Footer with Back button */}
      <div className="dhl-screen-footer">
        <button className="dhl-back-button" onClick={onBack}>{script.getText(language, 'common.back')}</button>
      </div>

      {/* Home Confirm Popup */}
      {showHomeConfirmPopup && (
        <HomeConfirmPopup onConfirm={onConfirmHome} onCancel={onCancelHome} language={language} />
      )}
    </div>
  );
}

export default HelpScreen;
