import React, { useEffect } from 'react';
import script from '../../../script';

function NoAvailableCompartmentsPopup({ onClose, language }) {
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
        <h3 className="dhl-popup-title">{script.getText(language, 'popups.noAvailableCompartmentsTitle')}</h3>
        <img src="/Assets/ball.png" alt="No Available Compartments" className="dhl-balls-image" />
        <p className="dhl-unknown-code-location">{script.getText(language, 'popups.noAvailableCompartmentsMessage')}</p>
        <button className="dhl-popup-close" onClick={onClose}>
          {script.getText(language, 'common.close')}
        </button>
      </div>
    </div>
  );
}

export default NoAvailableCompartmentsPopup;
