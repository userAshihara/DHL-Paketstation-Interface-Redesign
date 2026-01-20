import React, { useState, useEffect } from 'react';
import script from '../../script';
import '../shared/shared.css';
import './PackageDropoff.css';
import ManualInputScreen from './screens/ManualInputScreen';
import CompartmentSizeScreen from './screens/CompartmentSizeScreen';
import RegistrationQuestionScreen from './screens/RegistrationQuestionScreen';
import SummaryScreen from './screens/SummaryScreen';
import ThankYouScreen from '../shared/screens/ThankYouScreen';
import LockerScreen from '../shared/LockerScreen';
import HomeConfirmPopup from '../shared/popups/HomeConfirmPopup';
import InvalidScanPopup from '../shared/popups/InvalidScanPopup';
import UnknownCodePopup from '../shared/popups/UnknownCodePopup';
import NoAvailableCompartmentsPopup from '../shared/popups/NoAvailableCompartmentsPopup';

function PackageDropoff({ inputValue, setInputValue, loading, handleBack, handleSubmit, language, onLanguageChange, onHelpClick }) {
  const [showManualInputScreen, setShowManualInputScreen] = useState(false);
  const [showCompartmentSizeScreen, setShowCompartmentSizeScreen] = useState(false);
  const [showLockerScreen, setShowLockerScreen] = useState(false);
  const [showRegistrationQuestionScreen, setShowRegistrationQuestionScreen] = useState(false);
  const [showSummaryScreen, setShowSummaryScreen] = useState(false);
  const [showThankYouScreen, setShowThankYouScreen] = useState(false);
  const [selectedCompartmentSize, setSelectedCompartmentSize] = useState(null);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [noReceipt, setNoReceipt] = useState(false);
  const [showHomeConfirmPopup, setShowHomeConfirmPopup] = useState(false);
  const [showInvalidScanPopup, setShowInvalidScanPopup] = useState(false);
  const [showUnknownCodePopup, setShowUnknownCodePopup] = useState(false);
  const [showNoAvailableCompartmentsPopup, setShowNoAvailableCompartmentsPopup] = useState(false);
  const [lockerScreenAction, setLockerScreenAction] = useState('normal'); // 'normal', 'selectAnother', 'cancel'
  const [lockerScreenSource, setLockerScreenSource] = useState(null); // 'scanValid' or 'manualInput'
  const [manualInputSelected, setManualInputSelected] = useState(false);
  const [cursorPosition, setCursorPosition] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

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

  const handleManualSubmit = () => {
    if (inputValue === '12') {
      setErrorMessage('');
      setShowManualInputScreen(false);
      setShowUnknownCodePopup(true);
    } else if (inputValue === '123') {
      setErrorMessage('');
      setShowManualInputScreen(false);
      setShowCompartmentSizeScreen(true);
    } else {
      setErrorMessage(script.getText(language, 'dropoff.invalidCode'));
    }
  };

  const handleScanValid = () => {
    // Simulate a valid scan - go to compartment size screen (same flow as manual input)
    // Reset all other screens to ensure clean state
    setShowManualInputScreen(false);
    setShowLockerScreen(false);
    setShowRegistrationQuestionScreen(false);
    setShowSummaryScreen(false);
    setShowThankYouScreen(false);
    setShowInvalidScanPopup(false);
    setShowUnknownCodePopup(false);
    setErrorMessage('');
    setLockerScreenSource('scanValid'); // Track that we came from scan valid
    setLockerScreenAction('normal');
    setShowCompartmentSizeScreen(true);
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

  const handleFull = () => {
    setShowNoAvailableCompartmentsPopup(true);
  };

  const handleCloseNoAvailableCompartmentsPopup = () => {
    setShowNoAvailableCompartmentsPopup(false);
  };

  const handleBackToMain = () => {
    setShowManualInputScreen(false);
    setErrorMessage('');
    setInputValue('');
    setCursorPosition(0);
  };

  const handleBackFromSizeSelection = () => {
    setShowCompartmentSizeScreen(false);
    if (lockerScreenSource === 'scanValid') {
      // Go back to main scanning screen
      setLockerScreenSource(null);
    } else {
      // Go back to Manual Input Screen (for manual input flow)
      setShowManualInputScreen(true);
      setLockerScreenSource(null);
    }
  };

  const handleSizeSelection = (size, accessible) => {
    setSelectedCompartmentSize(size);
    setShowCompartmentSizeScreen(false);
    setLockerScreenAction('normal'); // Reset to normal flow
    // Keep the existing lockerScreenSource (either 'scanValid' or 'manualInput')
    // Both flows go through compartment size selection
    setShowLockerScreen(true);
  };

  const handleBackFromLocker = () => {
    setShowLockerScreen(false);
    setLockerScreenAction('normal');
    // Always go back to Compartment Size Screen (both scan valid and manual input lead there)
    setShowCompartmentSizeScreen(true);
    setLockerScreenSource(null);
  };

  const handleDoneFromLocker = () => {
    setShowLockerScreen(false);
    setLockerScreenAction('normal');
    setLockerScreenSource(null); // Reset source
    setShowRegistrationQuestionScreen(true);
  };

  // Auto-navigate after locker screen when triggered from summary actions
  useEffect(() => {
    if (showLockerScreen && lockerScreenAction !== 'normal') {
      const timer = setTimeout(() => {
        setShowLockerScreen(false);
        if (lockerScreenAction === 'selectAnother') {
          setShowCompartmentSizeScreen(true);
        } else if (lockerScreenAction === 'cancel') {
          setShowThankYouScreen(true);
        }
        setLockerScreenAction('normal');
      }, 6000); // Changed to 6 seconds

      return () => clearTimeout(timer);
    }
  }, [showLockerScreen, lockerScreenAction]);

  const handleBackFromRegistration = () => {
    setShowRegistrationQuestionScreen(false);
    setLockerScreenAction('normal'); // Reset to normal flow
    setShowLockerScreen(true);
  };


  const handleRegistrationNo = () => {
    // User selected no on both questions, complete without email
    setShowRegistrationQuestionScreen(false);
    handleSubmit();
  };

  const handleEmailSubmit = (email) => {
    setSubmittedEmail(email);
    setNoReceipt(false);
    setShowRegistrationQuestionScreen(false);
    setShowSummaryScreen(true);
  };

  const handleNoReceipt = () => {
    setSubmittedEmail('');
    setNoReceipt(true);
    setShowRegistrationQuestionScreen(false);
    setShowSummaryScreen(true);
  };

  const handleCompleteProcess = () => {
    setShowSummaryScreen(false);
    setShowThankYouScreen(true);
  };

  const handleEmailChange = () => {
    setShowSummaryScreen(false);
    setShowRegistrationQuestionScreen(true);
  };

  const handleBackFromSummary = () => {
    setShowSummaryScreen(false);
    setShowRegistrationQuestionScreen(true); // Go back to Registration Question Screen
  };

  const handleSelectAnotherCompartment = () => {
    setShowSummaryScreen(false);
    setLockerScreenAction('selectAnother');
    setShowLockerScreen(true);
  };

  const handleCancelStorage = () => {
    setShowSummaryScreen(false);
    setLockerScreenAction('cancel');
    setShowLockerScreen(true);
  };

  const handleReturnToHome = () => {
    setShowThankYouScreen(false);
    handleBack();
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

  // Thank You Screen
  if (showThankYouScreen) {
    return <ThankYouScreen onReturnToHome={handleReturnToHome} language={language} isDropoff={true} />;
  }

  // Summary Screen
  if (showSummaryScreen) {
    return (
      <SummaryScreen
        email={submittedEmail}
        noReceipt={noReceipt}
        compartmentSize={selectedCompartmentSize}
        onEmailChange={handleEmailChange}
        onComplete={handleCompleteProcess}
        onSelectAnotherCompartment={handleSelectAnotherCompartment}
        onCancelStorage={handleCancelStorage}
        onBack={handleBackFromSummary}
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

  // Registration Question Screen
  if (showRegistrationQuestionScreen) {
    return (
      <RegistrationQuestionScreen
        onNo={handleRegistrationNo}
        onNoReceipt={handleNoReceipt}
        onSubmitEmail={handleEmailSubmit}
        language={language}
        onLanguageChange={onLanguageChange}
        onHomeClick={handleHomeClick}
        showHomeConfirmPopup={showHomeConfirmPopup}
        onConfirmHome={handleConfirmHome}
        onCancelHome={handleCancelHome}
        onBack={handleBackFromRegistration}
        onHelpClick={onHelpClick}
      />
    );
  }


  // Locker Screen
  if (showLockerScreen) {
    return (
      <LockerScreen
        onBack={handleBackFromLocker}
        onDone={handleDoneFromLocker}
        compartmentSize={selectedCompartmentSize || 'small'}
        language={language}
        onLanguageChange={onLanguageChange}
        onHomeClick={handleHomeClick}
        showHomeConfirmPopup={showHomeConfirmPopup}
        onConfirmHome={handleConfirmHome}
        onCancelHome={handleCancelHome}
        disableAutoTimer={lockerScreenAction !== 'normal'} // Disable timer for special actions
        onHelpClick={onHelpClick}
        isPickup={false}
      />
    );
  }

  // Compartment Size Selection Screen
  if (showCompartmentSizeScreen) {
    return (
      <CompartmentSizeScreen
        onBack={handleBackFromSizeSelection}
        onSelect={handleSizeSelection}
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
          {script.getText(language, 'dropoff.scanValid')}
        </button>
        <button className="dhl-test-button dhl-test-button-invalid" onClick={handleInvalidScan}>
          {script.getText(language, 'dropoff.invalidScan')}
        </button>
        <button className="dhl-test-button dhl-test-button-valid-code" onClick={handleValidCode}>
          {script.getText(language, 'dropoff.validCode')}
        </button>
        <button className="dhl-test-button dhl-test-button-full" onClick={handleFull}>
          {script.getText(language, 'dropoff.full')}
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
          <div className="dhl-complete-process-text">{script.getText(language, 'dropoff.completeProcessText')}</div>
          <div className="dhl-code-info-section">
            <div className="dhl-code-info-item">
              <img src="/Assets/PickupQR.png" alt="QR Code" className="dhl-code-icon" />
              <div className="dhl-code-info-content">
                <h4 className="dhl-code-title">{script.getText(language, 'dropoff.pickupCodeTitle')}</h4>
                <p className="dhl-code-description">{script.getText(language, 'dropoff.pickupCodeDescription')}</p>
              </div>
            </div>
            
            <div className="dhl-code-info-item">
              <img src="/Assets/notif.png" alt="Notification" className="dhl-code-icon" />
              <div className="dhl-code-info-content">
                <h4 className="dhl-code-title">{script.getText(language, 'dropoff.notificationCodeTitle')}</h4>
                <p className="dhl-code-description">{script.getText(language, 'dropoff.notificationCodeDescription')}</p>
              </div>
            </div>
            
            <div className="dhl-code-info-item">
              <img src="/Assets/manual input.png" alt="Manual Input" className="dhl-code-icon" />
              <div className="dhl-code-info-content">
                <h4 className="dhl-code-title">{script.getText(language, 'dropoff.manualInputTitle')}</h4>
                <p className="dhl-code-description">{script.getText(language, 'dropoff.manualInputDescription')}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Panel - Code Entry (Yellow) */}
        <div className="dhl-panel-right">
          {/* Scanning Area */}
          <div className="dhl-scanning-area">
            <h3 className="dhl-panel-title">{script.getText(language, 'dropoff.title')}</h3>
            <p className="dhl-panel-instruction">{script.getText(language, 'dropoff.scanInstructions')}</p>
            
            <div className="dhl-scanner-illustration">
              <img src="/Assets/scanner.png" alt="Scanner" className="dhl-scanner-image" />
            </div>
            <p className="dhl-scanner-distance">{script.getText(language, 'dropoff.scannerDistance')}</p>
          </div>
          
          <div className="dhl-separator-container">
            <div className="dhl-separator">{script.getText(language, 'dropoff.or')}</div>
          </div>
          
          {/* Manual Input Section - Separated */}
          <div className="dhl-manual-input-section-container">
            <button 
              className={`dhl-manual-input-button ${manualInputSelected ? 'selected' : ''}`}
              onClick={handleManualInputClick}
            >
              {script.getText(language, 'dropoff.manualInput')}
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
          {loading ? script.getText(language, 'dropoff.processing') : script.getText(language, 'common.continue')}
        </button>
      </div>

      {/* Invalid Scan Popup */}
      {showInvalidScanPopup && <InvalidScanPopup onClose={handleClosePopup} language={language} />}

      {/* Unknown Code Popup */}
      {showUnknownCodePopup && <UnknownCodePopup onClose={handleCloseUnknownCodePopup} language={language} />}

      {/* No Available Compartments Popup */}
      {showNoAvailableCompartmentsPopup && <NoAvailableCompartmentsPopup onClose={handleCloseNoAvailableCompartmentsPopup} language={language} />}

      {/* Home Confirm Popup */}
      {showHomeConfirmPopup && (
        <HomeConfirmPopup onConfirm={handleConfirmHome} onCancel={handleCancelHome} language={language} />
      )}
    </div>
    </>
  );
}

export default PackageDropoff;
