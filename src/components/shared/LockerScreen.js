import React, { useEffect } from 'react';
import script from '../../script';
import HomeConfirmPopup from './popups/HomeConfirmPopup';
import ProgressIndicator from './ProgressIndicator';

function LockerScreen({ onBack, onDone, compartmentSize = 'small', language, onLanguageChange, onHomeClick, showHomeConfirmPopup, onConfirmHome, onCancelHome, disableAutoTimer = false, onHelpClick, isPickup = false }) {
  // Auto-close timer: 6 seconds (only for normal flow)
  useEffect(() => {
    if (disableAutoTimer) return; // Skip timer if disabled
    
    const timer = setTimeout(() => {
      onDone();
    }, 6000);

    return () => clearTimeout(timer);
  }, [onDone, disableAutoTimer]);

  // Different highlight positions for different compartment sizes
  // These will need to be adjusted based on the actual locker image layout
  const highlightPositions = {
    small: {
      top: '45.9%',
      left: '69.5%',
      width: '11%',
      height: '5.7%',
    },
    medium: {
      top: '64%',
      left: '69.5%',
      width: '11%',
      height: '10%',
    },
    large: {
      top: '3%',
      left: '59.2%',
      width: '10%',
      height: '37%',
    },
  };

  const highlightStyle = highlightPositions[compartmentSize] || highlightPositions.small;
  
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

      {/* Progress Indicator - Step 2 of 2 for pickup, Step 3 of 5 for dropoff */}
      <ProgressIndicator 
        currentStep={isPickup ? 2 : 3} 
        totalSteps={isPickup ? 2 : 5} 
        language={language} 
      />
      
      <div className="dhl-locker-screen">
        <h2 className="dhl-locker-instruction">{script.getText(language, isPickup ? 'pickup.lockerInstruction' : 'dropoff.lockerInstruction')}</h2>
        
        <div className="dhl-locker-image-container">
          <img 
            src="/Assets/image.png" 
            alt="DHL Packstation" 
            className="dhl-locker-image"
          />
          {/* Overlay highlight for selected compartment */}
          <div 
            className={`dhl-locker-highlight dhl-locker-highlight-${compartmentSize}`}
            style={{
              position: 'absolute',
              top: highlightStyle.top,
              left: highlightStyle.left,
              width: highlightStyle.width,
              height: highlightStyle.height,
              border: '6px solid #000000',
              borderRadius: '4px',
              boxShadow: '0 0 20px rgba(0, 0, 0, 0.9), 0 0 40px rgba(0, 0, 0, 0.6)',
              pointerEvents: 'none',
              animation: 'pulseGlow 1.5s ease-in-out infinite',
            }}
          />
        </div>
        
        <div className="dhl-screen-footer">
          <button className="dhl-back-button" onClick={onBack}>{script.getText(language, 'common.back')}</button>
          <button className="dhl-done-button" onClick={onDone}>{script.getText(language, isPickup ? 'pickup.done' : 'dropoff.done')}</button>
        </div>
      </div>

      {/* Home Confirm Popup */}
      {showHomeConfirmPopup && (
        <HomeConfirmPopup onConfirm={onConfirmHome} onCancel={onCancelHome} language={language} />
      )}
    </div>
  );
}

export default LockerScreen;
