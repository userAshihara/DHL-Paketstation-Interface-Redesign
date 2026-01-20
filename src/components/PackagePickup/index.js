import React, { useState } from 'react';
import script from '../../script';
import '../shared/shared.css';
import './PackagePickup.css';
import LockerScreen from '../shared/LockerScreen';
import ThankYouScreen from '../shared/screens/ThankYouScreen';
import ManualInputScreen from './screens/ManualInputScreen';
import InvalidScanPopup from '../shared/popups/InvalidScanPopup';
import HomeConfirmPopup from '../shared/popups/HomeConfirmPopup';
import UnknownCodePopup from '../shared/popups/UnknownCodePopup';

function PackagePickup({ inputValue, setInputValue, loading, handleBack, handleSubmit, language, onLanguageChange, onHelpClick }) {
  const [showManualInputScreen, setShowManualInputScreen] = useState(false);
  const [showLockerScreen, setShowLockerScreen] = useState(false);
  const [showThankYouScreen, setShowThankYouScreen] = useState(false);
  const [showInvalidScanPopup, setShowInvalidScanPopup] = useState(false);
  const [showUnknownCodePopup, setShowUnknownCodePopup] = useState(false);
  const [showHomeConfirmPopup, setShowHomeConfirmPopup] = useState(false);
  const [manualInputSelected, setManualInputSelected] = useState(false);
  const [cursorPosition, setCursorPosition] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [lockerScreenSource, setLockerScreenSource] = useState(null); // 'scanValid' or 'manualInput'

  const handleKeyPress = (key) => {
    if (key === 'delete') {
      if (inputValue.length > 0 && cursorPosition > 0) {
        const newValue = inputValue.slice(0, cursorPosition - 1) + inputValue.slice(cursorPosition);
        setInputValue(newValue);
        setCursorPosition(Math.max(0, cursorPosition - 1));
      }
    } else {
      const newValue = inputValue.slice(0, cursorPosition) + key + inputValue.slice(cursorPosition);
      setInputValue(newValue);
      setCursorPosition(cursorPosition + 1);
    }
  };

  const handleManualInputClick = () => {
    setManualInputSelected(true);
  };

  const handleContinueToManualInput = () => {
    if (manualInputSelected) {
      setShowManualInputScreen(true);
    }
  };

  const handleBackToMain = () => {
    setShowManualInputScreen(false);
    setErrorMessage('');
  };

  const handleManualSubmit = () => {
    if (inputValue === '12') {
      setErrorMessage('');
      setShowManualInputScreen(false);
      setShowUnknownCodePopup(true);
    } else if (inputValue === '123') {
      setErrorMessage('');
      setShowManualInputScreen(false);
      setLockerScreenSource('manualInput');
      setShowLockerScreen(true);
    } else {
      setErrorMessage(script.getText(language, 'pickup.invalidCode'));
    }
  };

  const handleBackToScanning = () => {
    setShowLockerScreen(false);
    if (lockerScreenSource === 'scanValid') {
      // Go back to main scanning screen
      setLockerScreenSource(null);
      setErrorMessage('');
    } else if (lockerScreenSource === 'manualInput') {
      // Go back to Manual Input Screen
      setShowManualInputScreen(true);
      setLockerScreenSource(null);
      setErrorMessage('');
    }
  };

  const handleScanValid = () => {
    setLockerScreenSource('scanValid');
    setShowLockerScreen(true);
  };

  const handleInvalidScan = () => {
    setShowInvalidScanPopup(true);
  };

  const handleClosePopup = () => {
    setShowInvalidScanPopup(false);
  };

  const handleValidCode = () => {
    setShowUnknownCodePopup(true);
  };

  const handleCloseUnknownCodePopup = () => {
    setShowUnknownCodePopup(false);
  };

  const handleHomeClick = () => {
    setShowHomeConfirmPopup(true);
  };

  const handleConfirmHome = () => {
    setShowHomeConfirmPopup(false);
    handleBack();
  };

  const handleCancelHome = () => {
    setShowHomeConfirmPopup(false);
  };

  const handleClear = () => {
    setInputValue('');
    setCursorPosition(0);
  };

  const handleCursorMove = (position) => {
    setCursorPosition(position);
  };

  const handleDone = () => {
    setShowLockerScreen(false);
    setLockerScreenSource(null); // Reset source
    setShowThankYouScreen(true);
  };

  const handleReturnToHome = () => {
    setShowThankYouScreen(false);
    handleBack();
  };

  // Thank You Screen
  if (showThankYouScreen) {
    return <ThankYouScreen onReturnToHome={handleReturnToHome} language={language} isDropoff={false} />;
  }

  // Locker Screen (using 'small' size for package pickup)
  if (showLockerScreen) {
    return <LockerScreen onBack={handleBackToScanning} onDone={handleDone} compartmentSize="small" language={language} onLanguageChange={onLanguageChange} onHomeClick={handleHomeClick} showHomeConfirmPopup={showHomeConfirmPopup} onConfirmHome={handleConfirmHome} onCancelHome={handleCancelHome} onHelpClick={onHelpClick} isPickup={true} />;
  }

  // Manual Input Screen
  if (showManualInputScreen) {
    return (
      <ManualInputScreen
        inputValue={inputValue}
        cursorPosition={cursorPosition}
        errorMessage={errorMessage}
        onKeyPress={handleKeyPress}
        onCursorMove={handleCursorMove}
        onClear={handleClear}
        onBack={handleBackToMain}
        onSubmit={handleManualSubmit}
        loading={loading}
        language={language}
        onLanguageChange={onLanguageChange}
        onHomeClick={handleHomeClick}
        showHomeConfirmPopup={showHomeConfirmPopup}
        onConfirmHome={handleConfirmHome}
        onCancelHome={handleCancelHome}
        onHelpClick={onHelpClick}
      />
    );
  }

  return (
    <>
      {/* Test Buttons - Outside 4:3 screen area */}
      <div className="dhl-test-buttons-outside">
        <button className="dhl-test-button dhl-test-button-valid" onClick={handleScanValid}>
          {script.getText(language, 'pickup.scanValid')}
        </button>
        <button className="dhl-test-button dhl-test-button-invalid" onClick={handleInvalidScan}>
          {script.getText(language, 'pickup.invalidScan')}
        </button>
        <button className="dhl-test-button dhl-test-button-valid-code" onClick={handleValidCode}>
          {script.getText(language, 'pickup.validCode')}
        </button>
      </div>
      
    <div className="dhl-screen">
      {/* Header - consistent across all screens */}
      <div className="dhl-screen-header">
        <button className="dhl-header-home-button" onClick={handleHomeClick}>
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
      
      {/* Two-panel content area */}
      <div className="dhl-screen-content-two-panel">
        {/* Left Panel - Code Instructions */}
        <div className="dhl-panel-left">
          <div className="dhl-complete-process-text">{script.getText(language, 'pickup.completeProcessText')}</div>
          <div className="dhl-code-info-section">
            <div className="dhl-code-info-item">
              <img src="/Assets/PickupQR.png" alt="QR Code" className="dhl-code-icon" />
              <div className="dhl-code-info-content">
                <h4 className="dhl-code-title">{script.getText(language, 'pickup.pickupCodeTitle')}</h4>
                <p className="dhl-code-description">{script.getText(language, 'pickup.pickupCodeDescription')}</p>
              </div>
            </div>
            
            <div className="dhl-code-info-item">
              <img src="/Assets/notif.png" alt="Notification" className="dhl-code-icon" />
              <div className="dhl-code-info-content">
                <h4 className="dhl-code-title">{script.getText(language, 'pickup.notificationCodeTitle')}</h4>
                <p className="dhl-code-description">{script.getText(language, 'pickup.notificationCodeDescription')}</p>
              </div>
            </div>
            
            <div className="dhl-code-info-item">
              <img src="/Assets/manual input.png" alt="Manual Input" className="dhl-code-icon" />
              <div className="dhl-code-info-content">
                <h4 className="dhl-code-title">{script.getText(language, 'pickup.manualInputTitle')}</h4>
                <p className="dhl-code-description">{script.getText(language, 'pickup.manualInputDescription')}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Panel - Code Entry (Yellow) */}
        <div className="dhl-panel-right">
          {/* Scanning Area */}
          <div className="dhl-scanning-area">
            <h3 className="dhl-panel-title">{script.getText(language, 'pickup.title')}</h3>
            <p className="dhl-panel-instruction">{script.getText(language, 'pickup.scanInstructions')}</p>
            
            <div className="dhl-scanner-illustration">
              <img src="/Assets/scanner.png" alt="Scanner" className="dhl-scanner-image" />
            </div>
            <p className="dhl-scanner-distance">{script.getText(language, 'pickup.scannerDistance')}</p>
          </div>
          
          <div className="dhl-separator-container">
            <div className="dhl-separator">{script.getText(language, 'pickup.or')}</div>
          </div>
          
          {/* Manual Input Section - Separated */}
          <div className="dhl-manual-input-section-container">
            <button 
              className={`dhl-manual-input-button ${manualInputSelected ? 'selected' : ''}`}
              onClick={handleManualInputClick}
            >
              {script.getText(language, 'pickup.manualInput')}
            </button>
          </div>
        </div>
      </div>
      
      {/* Footer - consistent across all screens: Back (left) and Continue (right) */}
      <div className="dhl-screen-footer">
        <button className="dhl-back-button" onClick={handleBack}>{script.getText(language, 'common.back')}</button>
        <button
          className="dhl-continue-button"
          onClick={manualInputSelected ? handleContinueToManualInput : handleSubmit}
          disabled={(!inputValue && !manualInputSelected) || loading}
        >
          {loading ? script.getText(language, 'pickup.loading') : script.getText(language, 'common.continue')}
        </button>
      </div>
      
      {/* Invalid Scan Popup */}
      {showInvalidScanPopup && <InvalidScanPopup onClose={handleClosePopup} language={language} />}

      {/* Unknown Code Popup */}
      {showUnknownCodePopup && <UnknownCodePopup onClose={handleCloseUnknownCodePopup} language={language} />}

      {/* Home Confirm Popup */}
      {showHomeConfirmPopup && (
        <HomeConfirmPopup onConfirm={handleConfirmHome} onCancel={handleCancelHome} language={language} />
      )}
    </div>
    </>
  );
}

export default PackagePickup;
