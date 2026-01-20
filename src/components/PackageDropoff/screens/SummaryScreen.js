import React from 'react';
import script from '../../../script';
import HomeConfirmPopup from '../../shared/popups/HomeConfirmPopup';
import ProgressIndicator from '../../shared/ProgressIndicator';

function SummaryScreen({ email, noReceipt, compartmentSize, onEmailChange, onComplete, onSelectAnotherCompartment, onCancelStorage, onBack, language, onLanguageChange, onHomeClick, showHomeConfirmPopup, onConfirmHome, onCancelHome, onHelpClick }) {
  // Get compartment size display text
  const getCompartmentSizeText = () => {
    if (!compartmentSize) return script.getText(language, 'dropoff.sizeSmall'); // Default
    const sizeMap = {
      small: script.getText(language, 'dropoff.sizeSmall'),
      medium: script.getText(language, 'dropoff.sizeMedium'),
      large: script.getText(language, 'dropoff.sizeLarge'),
    };
    return sizeMap[compartmentSize] || script.getText(language, 'dropoff.sizeSmall');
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

      {/* Progress Indicator - Step 5 of 5 for dropoff */}
      <ProgressIndicator currentStep={5} totalSteps={5} language={language} />

      <div className="dhl-summary-screen">
        {/* Compartment Size Section */}
        <div className="dhl-summary-section">
          <h2 className="dhl-summary-section-title">{script.getText(language, 'dropoff.compartmentSizeChosen')}</h2>
          <div className="dhl-compartment-size-display">
            <span className="dhl-compartment-size-value">{getCompartmentSizeText()}</span>
          </div>
        </div>

        {/* Contact Data Verification Section */}
        <div className="dhl-summary-section">
          <h2 className="dhl-summary-section-title">{script.getText(language, 'dropoff.summaryTitle')}</h2>
          <div className="dhl-email-display">
            {noReceipt ? (
              <>
                <span className="dhl-email-label">{script.getText(language, 'dropoff.emailLabel')} </span>
                <span className="dhl-no-receipt-message">{script.getText(language, 'dropoff.noReceiptMessage')}</span>
              </>
            ) : (
              <>
                <span className="dhl-email-label">{script.getText(language, 'dropoff.emailLabel')} </span>
                <span className="dhl-email-value">{email || 'demo@gmail.com'}</span>
                <button className="dhl-change-button" onClick={onEmailChange}>
                  <img src="/Assets/pen.png" alt="Change" className="dhl-change-icon" />
                  <span>{script.getText(language, 'dropoff.change')}</span>
                </button>
              </>
            )}
          </div>
          <div className="dhl-delivery-address-display">
            <span className="dhl-delivery-label">{script.getText(language, 'dropoff.deliveringTo')}</span>
            <span className="dhl-delivery-address">{script.getText(language, 'dropoff.deliveryAddress')}</span>
          </div>
        </div>

        {/* Storage Success Section */}
        <div className="dhl-summary-section">
          <h2 className="dhl-summary-section-title">{script.getText(language, 'dropoff.storageSuccessfulQuestion')}</h2>
          <button className="dhl-complete-button" onClick={onComplete}>
            <span>✓</span>
            <span>{script.getText(language, 'dropoff.completeProcess')}</span>
          </button>
        </div>

        {/* Problems Section */}
        <div className="dhl-summary-section">
          <h2 className="dhl-summary-section-title">{script.getText(language, 'dropoff.problemsQuestion')}</h2>
          <div className="dhl-problem-buttons">
            <button className="dhl-select-compartment-button" onClick={onSelectAnotherCompartment}>
              <img src="/Assets/parcel.png" alt="Compartment" className="dhl-parcel-icon" />
              <span>{script.getText(language, 'dropoff.selectAnotherCompartment')}</span>
            </button>
            <button className="dhl-cancel-storage-button" onClick={onCancelStorage}>
              <span className="dhl-cancel-icon">✕</span>
              <span className="dhl-cancel-text">{script.getText(language, 'dropoff.cancelStorage')}</span>
            </button>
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

export default SummaryScreen;
