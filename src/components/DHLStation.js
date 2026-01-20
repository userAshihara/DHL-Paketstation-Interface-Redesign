import React, { useState, useRef } from 'react';
import script from '../script';
import PackagePickup from './PackagePickup';
import PackageDropoff from './PackageDropoff';
import HelpScreen from './shared/screens/HelpScreen';
import './DHLStation.css';

function DHLStation() {
  const [currentView, setCurrentView] = useState('menu');
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('en'); // Default language
  const [selectedMenuOption, setSelectedMenuOption] = useState(null);
  const [showHelpScreen, setShowHelpScreen] = useState(false);
  const [previousView, setPreviousView] = useState(null); // Track view before help screen
  const [showHomeConfirmPopup, setShowHomeConfirmPopup] = useState(false);
  // Refs to preserve component state when help screen is shown
  const packagePickupRef = useRef(null);
  const packageDropoffRef = useRef(null);

  const handleMenuSelect = (view) => {
    setSelectedMenuOption(view);
  };

  const handleContinue = () => {
    if (selectedMenuOption) {
      setCurrentView(selectedMenuOption);
      setInputValue('');
      setLoading(false);
      setSelectedMenuOption(null);
    }
  };

  const handleBack = () => {
    setCurrentView('menu');
    setInputValue('');
    setLoading(false);
    setSelectedMenuOption(null);
  };

  const handleSubmit = () => {
    setLoading(true);
    // Simulate processing
    setTimeout(() => {
      setLoading(false);
      // For prototype, just show success or go back
    }, 2000);
  };

  const handleLanguageChange = (langCode) => {
    setLanguage(langCode);
  };

  const handleHelpClick = () => {
    // Store current view before showing help
    setPreviousView(currentView);
    setShowHelpScreen(true);
  };

  const handleBackFromHelp = () => {
    // Return to previous view
    if (previousView) {
      setCurrentView(previousView);
      setPreviousView(null);
    } else {
      setCurrentView('menu');
    }
    setShowHelpScreen(false);
  };

  const handleHomeFromHelp = () => {
    setShowHomeConfirmPopup(true);
  };

  const handleConfirmHomeFromHelp = () => {
    setShowHelpScreen(false);
    setPreviousView(null);
    setCurrentView('menu');
    setShowHomeConfirmPopup(false);
  };

  const handleCancelHomeFromHelp = () => {
    setShowHomeConfirmPopup(false);
  };

  const renderMenu = () => (
    <div className="dhl-menu">
      <header className="dhl-top-header">
        <div className="dhl-logo-container">
          <img src="/Assets/DPlogo.png" alt="Deutsche Post" className="dhl-logo" />
          <img src="/Assets/logo.png" alt="DHL" className="dhl-logo" />
        </div>
        <div className="dhl-language-selector">
          {Object.entries(script.languages).map(([key, lang]) => (
            <button
              key={key}
              className={`dhl-language-button ${language === key ? 'active' : ''}`}
              onClick={() => handleLanguageChange(key)}
              title={lang.name}
            >
              {lang.flag}
            </button>
          ))}
        </div>
      </header>
      
      <div className="dhl-menu-content">
        <div className="dhl-menu-centered-content">
          <div className="dhl-welcome-title">{script.getText(language, 'config.welcomeTitle')}</div>
          <div className="dhl-welcome-text">{script.getText(language, 'config.welcomeText')}</div>
          <div className="dhl-menu-grid">
            {Object.entries(script.getText(language, 'menu')).map(([key, option]) => (
              <button
                key={key}
                className={`dhl-menu-button ${selectedMenuOption === key ? 'selected' : ''}`}
                onClick={() => handleMenuSelect(key)}
              >
                <img 
                  className="dhl-menu-icon" 
                  src={key === 'pickup' ? '/Assets/abholen.png' : key === 'dropoff' ? '/Assets/versenden.png' : ''} 
                  alt={option.title}
                />
                <span className="dhl-menu-title">{option.title}</span>
                <span className="dhl-menu-subtitle">{option.subtitle}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="dhl-bottom-buttons">
          <button className="dhl-help-button" onClick={handleHelpClick}>
            <img src="/Assets/info.png" alt="Help" className="dhl-help-icon" />
            <span>{script.getText(language, 'common.help')}</span>
          </button>
          <button 
            className="dhl-continue-button"
            onClick={handleContinue}
            disabled={!selectedMenuOption}
          >
            {script.getText(language, 'common.continue')}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="dhl-station">
      {showHelpScreen && (
        <div className="dhl-help-screen-overlay">
          <HelpScreen
            onBack={handleBackFromHelp}
            language={language}
            onLanguageChange={handleLanguageChange}
            onHomeClick={handleHomeFromHelp}
            showHomeConfirmPopup={showHomeConfirmPopup}
            onConfirmHome={handleConfirmHomeFromHelp}
            onCancelHome={handleCancelHomeFromHelp}
          />
        </div>
      )}
      {currentView === 'menu' && renderMenu()}
      {currentView === 'pickup' && (
        <PackagePickup
          ref={packagePickupRef}
          inputValue={inputValue}
          setInputValue={setInputValue}
          loading={loading}
          handleBack={handleBack}
          handleSubmit={handleSubmit}
          language={language}
          onLanguageChange={handleLanguageChange}
          onHelpClick={handleHelpClick}
        />
      )}
      {currentView === 'dropoff' && (
        <PackageDropoff
          ref={packageDropoffRef}
          inputValue={inputValue}
          setInputValue={setInputValue}
          loading={loading}
          handleBack={handleBack}
          handleSubmit={handleSubmit}
          language={language}
          onLanguageChange={handleLanguageChange}
          onHelpClick={handleHelpClick}
        />
      )}
    </div>
  );
}

export default DHLStation;
