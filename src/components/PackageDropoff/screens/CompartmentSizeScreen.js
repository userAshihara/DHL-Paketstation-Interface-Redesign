import React, { useState } from 'react';
import script from '../../../script';
import HomeConfirmPopup from '../../shared/popups/HomeConfirmPopup';
import ProgressIndicator from '../../shared/ProgressIndicator';

function CompartmentSizeScreen({ onBack, onSelect, language, onLanguageChange, onHomeClick, showHomeConfirmPopup, onConfirmHome, onCancelHome, onHelpClick }) {
  const [selectedSize, setSelectedSize] = useState(null);

  const handleSizeSelect = (size) => {
    setSelectedSize(size);
  };

  const handleContinue = () => {
    if (selectedSize) {
      onSelect(selectedSize, false);
    }
  };

  return (
    <div className="dhl-screen">
      {/* Header - consistent across all screens */}
      <div className="dhl-screen-header">
        <button className="dhl-header-home-button" onClick={onHomeClick}>
          <img src="/Assets/home.png" alt="Home" className="dhl-header-icon" />
          <span>{script.getText(language, 'common.home')}</span>
        </button>
        <div style={{ marginLeft: 'auto' }}></div>
        <button className="dhl-header-help-button" onClick={onHelpClick}>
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

      {/* Progress Indicator - Step 2 of 5 for dropoff */}
      <ProgressIndicator currentStep={2} totalSteps={5} language={language} />

      <div className="dhl-compartment-size-screen">
        <h2 className="dhl-compartment-size-title">{script.getText(language, 'dropoff.selectSizeTitle')}</h2>
        
        <div className="dhl-compartment-size-options">
          <button
            className={`dhl-compartment-option ${selectedSize === 'small' ? 'selected' : ''}`}
            onClick={() => handleSizeSelect('small')}
          >
            <div className="dhl-compartment-image-container">
              <img src="/Assets/small.png" alt="Small compartment" className="dhl-compartment-image" />
            </div>
            <div className="dhl-compartment-footer">
              <div className="dhl-compartment-size-name">{script.getText(language, 'dropoff.sizeSmall')}</div>
              <div className="dhl-compartment-dimensions">{script.getText(language, 'dropoff.sizeSmallDimensions')}</div>
            </div>
          </button>

          <button
            className={`dhl-compartment-option ${selectedSize === 'medium' ? 'selected' : ''}`}
            onClick={() => handleSizeSelect('medium')}
          >
            <div className="dhl-compartment-image-container">
              <img src="/Assets/medium.png" alt="Medium compartment" className="dhl-compartment-image" />
            </div>
            <div className="dhl-compartment-footer">
              <div className="dhl-compartment-size-name">{script.getText(language, 'dropoff.sizeMedium')}</div>
              <div className="dhl-compartment-dimensions">{script.getText(language, 'dropoff.sizeMediumDimensions')}</div>
            </div>
          </button>

          <button
            className={`dhl-compartment-option ${selectedSize === 'large' ? 'selected' : ''}`}
            onClick={() => handleSizeSelect('large')}
          >
            <div className="dhl-compartment-image-container">
              <img src="/Assets/large.png" alt="Large compartment" className="dhl-compartment-image" />
            </div>
            <div className="dhl-compartment-footer">
              <div className="dhl-compartment-size-name">{script.getText(language, 'dropoff.sizeLarge')}</div>
              <div className="dhl-compartment-dimensions">{script.getText(language, 'dropoff.sizeLargeDimensions')}</div>
            </div>
          </button>
        </div>

        <div className="dhl-compartment-disclaimer">
          <p>{script.getText(language, 'dropoff.dimensionDisclaimer')}</p>
        </div>

        <div className="dhl-screen-footer">
          <button className="dhl-back-button" onClick={onBack}>{script.getText(language, 'common.back')}</button>
          <button
            className="dhl-continue-button"
            onClick={handleContinue}
            disabled={!selectedSize}
          >
            {script.getText(language, 'common.continue')}
          </button>
        </div>
      </div>

      {/* Home Confirm Popup */}
      {showHomeConfirmPopup && (
        <HomeConfirmPopup onConfirm={onConfirmHome} onCancel={onCancelHome} language={language} />
      )}
    </div>
  );
}

export default CompartmentSizeScreen;
