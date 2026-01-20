import React from 'react';
import script from '../../../script';
import HomeConfirmPopup from '../../shared/popups/HomeConfirmPopup';
import ProgressIndicator from '../../shared/ProgressIndicator';

function ManualInputScreen({ 
  inputValue, 
  cursorPosition, 
  errorMessage, 
  onKeyPress, 
  onCursorMove,
  onClear,
  onBack,
  onSubmit,
  loading,
  language,
  onLanguageChange,
  onHomeClick,
  showHomeConfirmPopup,
  onConfirmHome,
  onCancelHome,
  onHelpClick
}) {
  const exampleCode = '1234567890';
  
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

      {/* Progress Indicator - Step 1 of 5 for dropoff */}
      <ProgressIndicator currentStep={1} totalSteps={5} language={language} />

      <div className="dhl-manual-input-screen">
        <h2 className="dhl-manual-title">{script.getText(language, 'dropoff.manualInputTitle')}</h2>
        <p className="dhl-manual-subtitle">{script.getText(language, 'dropoff.manualInputSubtitle')}</p>
        
        <div className="dhl-input-with-arrows">
          <div className="dhl-input-container">
            <div className="dhl-input-wrapper">
              {inputValue.length === 0 ? (
                <>
                  <span className="dhl-input-placeholder">{exampleCode}</span>
                  <span className="dhl-input-cursor"></span>
                </>
              ) : (
                <>
                  <span className="dhl-input-text">{inputValue.slice(0, cursorPosition)}</span>
                  <span className="dhl-input-cursor"></span>
                  <span className="dhl-input-text">{inputValue.slice(cursorPosition)}</span>
                </>
              )}
            </div>
            {errorMessage && (
              <div className="dhl-input-error">{errorMessage}</div>
            )}
          </div>
          <button className="dhl-arrow-button" onClick={() => onCursorMove(Math.max(0, cursorPosition - 1))}>←</button>
          <button className="dhl-arrow-button" onClick={() => onCursorMove(Math.min(inputValue.length, cursorPosition + 1))}>→</button>
        </div>
        
        <div className="dhl-virtual-keyboard">
          <button className="dhl-keyboard-key dhl-keyboard-clear" onClick={onClear}>{script.getText(language, 'dropoff.clear')}</button>
          <div className="dhl-keyboard-main">
            <div className="dhl-keyboard-numbers">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                <button 
                  key={num} 
                  className="dhl-keyboard-key dhl-keyboard-number"
                  onClick={() => onKeyPress(num.toString())}
                >
                  {num}
                </button>
              ))}
              <button 
                className="dhl-keyboard-key dhl-keyboard-zero"
                onClick={() => onKeyPress('0')}
              >
                0
              </button>
            </div>
            <button 
              className="dhl-keyboard-key dhl-keyboard-delete" 
              onClick={() => onKeyPress('delete')}
            >
              {script.getText(language, 'dropoff.delete')}
            </button>
          </div>
        </div>
        
        <div className="dhl-manual-footer">
          <button className="dhl-back-button-blue" onClick={onBack}>{script.getText(language, 'common.back')}</button>
          <button 
            className="dhl-confirm-button" 
            onClick={onSubmit}
            disabled={!inputValue || loading}
          >
            {script.getText(language, 'dropoff.confirm')}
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

export default ManualInputScreen;
