import React from 'react';
import script from '../../../script';

function ReceiptCancelPopup({ onConfirm, onCancel, language }) {
  return (
    <div className="dhl-popup-overlay dhl-receipt-cancel-overlay" onClick={onCancel}>
      <div className="dhl-popup-content dhl-receipt-cancel-content" onClick={(e) => e.stopPropagation()}>
        <h3 className="dhl-receipt-cancel-title">{script.getText(language, 'popups.receiptCancelTitle')}</h3>
        <p className="dhl-receipt-cancel-message">{script.getText(language, 'popups.receiptCancelMessage')}</p>
        <div className="dhl-popup-buttons">
          <button className="dhl-popup-button dhl-popup-button-back" onClick={onCancel}>
            {script.getText(language, 'common.back')}
          </button>
          <button className="dhl-popup-button dhl-popup-button-no-receipt" onClick={onConfirm}>
            {script.getText(language, 'popups.noReceipt')}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReceiptCancelPopup;
