import React, { useState } from 'react';
import script from '../../../script';
import HomeConfirmPopup from '../../shared/popups/HomeConfirmPopup';
import ReceiptCancelPopup from '../popups/ReceiptCancelPopup';
import ProgressIndicator from '../../shared/ProgressIndicator';

function RegistrationQuestionScreen({ onNo, onNoReceipt, onSubmitEmail, language, onLanguageChange, onHomeClick, showHomeConfirmPopup, onConfirmHome, onCancelHome, onBack, onHelpClick }) {
  const [showSecondQuestion, setShowSecondQuestion] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [email, setEmail] = useState('');
  const [cursorPosition, setCursorPosition] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [showReceiptCancelPopup, setShowReceiptCancelPopup] = useState(false);
  const [keyboardFromSecondQuestion, setKeyboardFromSecondQuestion] = useState(false);
  const [firstQuestionSelected, setFirstQuestionSelected] = useState(null); // 'yes' or 'no'
  const [secondQuestionSelected, setSecondQuestionSelected] = useState(null); // 'yes' or 'no'

  const handleFirstNo = () => {
    setFirstQuestionSelected('no');
    setShowKeyboard(false); // Hide keyboard if it was showing
    setKeyboardFromSecondQuestion(false); // Reset keyboard source
    setShowSecondQuestion(true);
  };

  const handleFirstYes = () => {
    setFirstQuestionSelected('yes');
    setShowSecondQuestion(false); // Hide second question if it was showing
    setShowKeyboard(true);
    setKeyboardFromSecondQuestion(false); // Keyboard is from first question
  };

  const handleKeyPress = (key) => {
    if (key === 'delete') {
      if (email.length > 0 && cursorPosition > 0) {
        const newEmail = email.slice(0, cursorPosition - 1) + email.slice(cursorPosition);
        setEmail(newEmail);
        setCursorPosition(Math.max(0, cursorPosition - 1));
      }
    } else {
      const newEmail = email.slice(0, cursorPosition) + key + email.slice(cursorPosition);
      setEmail(newEmail);
      setCursorPosition(cursorPosition + 1);
    }
    setErrorMessage('');
  };

  const handleClear = () => {
    setEmail('');
    setCursorPosition(0);
    setErrorMessage('');
  };

  const handleEmailSubmit = () => {
    const trimmedEmail = email.trim();
    if (trimmedEmail === 'demo@gmail.com') {
      setErrorMessage('');
      onSubmitEmail(trimmedEmail);
    } else {
      setErrorMessage(script.getText(language, 'dropoff.invalidEmail'));
    }
  };

  const handleSecondYes = () => {
    setSecondQuestionSelected('yes');
    // Keep second question visible and show keyboard
    setShowKeyboard(true);
    setKeyboardFromSecondQuestion(true);
  };

  const handleSecondNo = () => {
    setSecondQuestionSelected('no');
    setShowReceiptCancelPopup(true); // Show warning popup
  };

  const handleConfirmNoReceipt = () => {
    setShowReceiptCancelPopup(false);
    onNoReceipt(); // Go to summary screen with no receipt
  };

  const handleCancelReceiptPopup = () => {
    setShowReceiptCancelPopup(false);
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

      {/* Progress Indicator - Step 4 of 5 for dropoff */}
      <ProgressIndicator currentStep={4} totalSteps={5} language={language} />
      
      <div className="dhl-registration-question-screen">
        <div className="dhl-registration-content">
          {/* First Question */}
          <div className="dhl-registration-question-row">
            <div className="dhl-registration-question-text">
              <h2 className="dhl-registration-title">{script.getText(language, 'dropoff.registeredCustomerQuestion')}</h2>
              <p className="dhl-registration-description">{script.getText(language, 'dropoff.registeredCustomerBenefits')}</p>
            </div>
            <div className="dhl-registration-buttons">
              <button className={`dhl-registration-button dhl-registration-button-no ${firstQuestionSelected === 'no' ? 'selected' : ''}`} onClick={handleFirstNo}>
                {script.getText(language, 'common.no')}
              </button>
              <button className={`dhl-registration-button dhl-registration-button-yes ${firstQuestionSelected === 'yes' ? 'selected' : ''}`} onClick={handleFirstYes}>
                {script.getText(language, 'common.yes')}
              </button>
            </div>
          </div>

          {/* Email Input and Keyboard (shown when Yes is clicked on first question) */}
          {showKeyboard && !keyboardFromSecondQuestion && (
            <div className="dhl-registration-email-section">
              <div className="dhl-input-with-arrows">
                <div className="dhl-input-container">
                  <div className="dhl-input-wrapper">
                    {email.length === 0 ? (
                      <>
                        <span className="dhl-input-placeholder">{script.getText(language, 'dropoff.emailPlaceholder')}</span>
                        <span className="dhl-input-cursor"></span>
                      </>
                    ) : (
                      <>
                        <span className="dhl-input-text">{email.slice(0, cursorPosition)}</span>
                        <span className="dhl-input-cursor"></span>
                        <span className="dhl-input-text">{email.slice(cursorPosition)}</span>
                      </>
                    )}
                  </div>
                  {errorMessage && (
                    <div className="dhl-input-error">{errorMessage}</div>
                  )}
                </div>
                <button className="dhl-arrow-button" onClick={() => setCursorPosition(Math.max(0, cursorPosition - 1))}>←</button>
                <button className="dhl-arrow-button" onClick={() => setCursorPosition(Math.min(email.length, cursorPosition + 1))}>→</button>
              </div>
              
              <div className="dhl-virtual-keyboard">
                <button className="dhl-keyboard-key dhl-keyboard-clear" onClick={handleClear}>{script.getText(language, 'dropoff.clear')}</button>
                <div className="dhl-keyboard-main">
                  <div className="dhl-keyboard-letters">
                    {['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '@', '.', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map(char => (
                      <button 
                        key={char} 
                        className="dhl-keyboard-key dhl-keyboard-letter"
                        onClick={() => handleKeyPress(char)}
                      >
                        {char}
                      </button>
                    ))}
                  </div>
                  <button 
                    className="dhl-keyboard-key dhl-keyboard-delete" 
                    onClick={() => handleKeyPress('delete')}
                  >
                    {script.getText(language, 'dropoff.delete')}
                  </button>
                </div>
              </div>

              <div className="dhl-registration-email-footer">
                <button 
                  className="dhl-continue-button" 
                  onClick={handleEmailSubmit}
                  disabled={!email}
                >
                  {script.getText(language, 'common.continue')}
                </button>
              </div>
            </div>
          )}

          {/* Second Question (shown when first No is clicked, stays visible when keyboard appears from second Yes) */}
          {showSecondQuestion && (
            <div className="dhl-registration-question-row">
              <div className="dhl-registration-question-text">
                <h2 className="dhl-registration-title">{script.getText(language, 'dropoff.receiptEmailPrompt')}</h2>
                <p className="dhl-registration-subtext">{script.getText(language, 'dropoff.receiptEmailSubtext')}</p>
              </div>
              <div className="dhl-registration-buttons">
                <button className={`dhl-registration-button dhl-registration-button-no ${secondQuestionSelected === 'no' ? 'selected' : ''}`} onClick={handleSecondNo}>
                  {script.getText(language, 'common.no')}
                </button>
                <button className={`dhl-registration-button dhl-registration-button-yes ${secondQuestionSelected === 'yes' ? 'selected' : ''}`} onClick={handleSecondYes}>
                  {script.getText(language, 'common.yes')}
                </button>
              </div>
            </div>
          )}

          {/* Email Input and Keyboard (shown when Yes is clicked on second question - appears below second question) */}
          {showKeyboard && keyboardFromSecondQuestion && (
            <div className="dhl-registration-email-section">
              <div className="dhl-input-with-arrows">
                <div className="dhl-input-container">
                  <div className="dhl-input-wrapper">
                    {email.length === 0 ? (
                      <>
                        <span className="dhl-input-placeholder">{script.getText(language, 'dropoff.emailPlaceholder')}</span>
                        <span className="dhl-input-cursor"></span>
                      </>
                    ) : (
                      <>
                        <span className="dhl-input-text">{email.slice(0, cursorPosition)}</span>
                        <span className="dhl-input-cursor"></span>
                        <span className="dhl-input-text">{email.slice(cursorPosition)}</span>
                      </>
                    )}
                  </div>
                  {errorMessage && (
                    <div className="dhl-input-error">{errorMessage}</div>
                  )}
                </div>
                <button className="dhl-arrow-button" onClick={() => setCursorPosition(Math.max(0, cursorPosition - 1))}>←</button>
                <button className="dhl-arrow-button" onClick={() => setCursorPosition(Math.min(email.length, cursorPosition + 1))}>→</button>
              </div>
              
              <div className="dhl-virtual-keyboard">
                <button className="dhl-keyboard-key dhl-keyboard-clear" onClick={handleClear}>{script.getText(language, 'dropoff.clear')}</button>
                <div className="dhl-keyboard-main">
                  <div className="dhl-keyboard-letters">
                    {['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '@', '.', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map(char => (
                      <button 
                        key={char} 
                        className="dhl-keyboard-key dhl-keyboard-letter"
                        onClick={() => handleKeyPress(char)}
                      >
                        {char}
                      </button>
                    ))}
                  </div>
                  <button 
                    className="dhl-keyboard-key dhl-keyboard-delete" 
                    onClick={() => handleKeyPress('delete')}
                  >
                    {script.getText(language, 'dropoff.delete')}
                  </button>
                </div>
              </div>

              <div className="dhl-registration-email-footer">
                <button 
                  className="dhl-continue-button" 
                  onClick={handleEmailSubmit}
                  disabled={!email}
                >
                  {script.getText(language, 'common.continue')}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer with Back button */}
        <div className="dhl-screen-footer">
          <button className="dhl-back-button" onClick={onBack}>{script.getText(language, 'common.back')}</button>
        </div>
      </div>

      {/* Home Confirm Popup */}
      {showHomeConfirmPopup && (
        <HomeConfirmPopup onConfirm={onConfirmHome} onCancel={onCancelHome} language={language} />
      )}

      {/* Receipt Cancel Popup */}
      {showReceiptCancelPopup && (
        <ReceiptCancelPopup onConfirm={handleConfirmNoReceipt} onCancel={handleCancelReceiptPopup} language={language} />
      )}
    </div>
  );
}

export default RegistrationQuestionScreen;
