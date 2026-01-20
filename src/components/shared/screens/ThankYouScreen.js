import React, { useEffect } from 'react';
import script from '../../../script';

function ThankYouScreen({ onReturnToHome, language, isDropoff = false }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onReturnToHome();
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, [onReturnToHome]);

  const section = isDropoff ? 'dropoff' : 'pickup';

  return (
    <div className="dhl-screen">
      <div className="dhl-thank-you-screen">
        <h2 className="dhl-thank-you-title">{script.getText(language, `${section}.thankYou`)}</h2>
        <p className="dhl-returning-text">{script.getText(language, `${section}.returningToHome`)}</p>
      </div>
    </div>
  );
}

export default ThankYouScreen;
