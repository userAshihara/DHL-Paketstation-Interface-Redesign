import React, { useEffect } from 'react';
import script from '../../../script';

function InvalidScanPopup({ onClose, language }) {
  // Auto-close timer: 15 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 15000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="dhl-popup-overlay" onClick={onClose}>
      <div className="dhl-popup-content" onClick={(e) => e.stopPropagation()}>
        <h3 className="dhl-popup-title">{script.getText(language, 'popups.invalidScanMessage')}</h3>
        <button className="dhl-popup-close" onClick={onClose}>
          {script.getText(language, 'common.close')}
        </button>
      </div>
    </div>
  );
}

export default InvalidScanPopup;
