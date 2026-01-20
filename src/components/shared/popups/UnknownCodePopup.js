import React, { useEffect } from 'react';
import script from '../../../script';

function UnknownCodePopup({ onClose, language }) {
  // Auto-close timer: 15 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 15000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="dhl-popup-overlay" onClick={onClose}>
      <div className="dhl-popup-content dhl-unknown-code-popup" onClick={(e) => e.stopPropagation()}>
        <h3 className="dhl-popup-title">{script.getText(language, 'popups.unknownCodeTitle')}</h3>
        <p className="dhl-unknown-code-message">{script.getText(language, 'popups.unknownCodeMessage')}</p>
        <img src="/Assets/konrad.png" alt="Location" className="dhl-konrad-image" />
        <p className="dhl-unknown-code-location">{script.getText(language, 'popups.unknownCodeLocation')}</p>
        <button className="dhl-popup-close" onClick={onClose}>
          {script.getText(language, 'common.close')}
        </button>
      </div>
    </div>
  );
}

export default UnknownCodePopup;
