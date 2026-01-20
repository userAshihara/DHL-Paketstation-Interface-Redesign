import React from 'react';
import script from '../../../script';

function HomeConfirmPopup({ onConfirm, onCancel, language }) {
  return (
    <div className="dhl-popup-overlay" onClick={onCancel}>
      <div className="dhl-popup-content" onClick={(e) => e.stopPropagation()}>
        <h3 className="dhl-popup-title">{script.getText(language, 'common.homeConfirmTitle')}</h3>
        <div className="dhl-popup-buttons">
          <button className="dhl-popup-button dhl-popup-button-yes" onClick={onConfirm}>
            {script.getText(language, 'common.yes')}
          </button>
          <button className="dhl-popup-button dhl-popup-button-no" onClick={onCancel}>
            {script.getText(language, 'common.no')}
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomeConfirmPopup;
