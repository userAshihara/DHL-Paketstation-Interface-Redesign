import React from 'react';
import './shared.css';

function ProgressIndicator({ currentStep, totalSteps, language }) {
  return (
    <div className="dhl-progress-indicator">
      <div className="dhl-progress-steps">
        {Array.from({ length: totalSteps }, (_, index) => (
          <div 
            key={index} 
            className={`dhl-progress-step ${index + 1 <= currentStep ? 'active' : ''} ${index + 1 === currentStep ? 'current' : ''}`}
          >
            <div className="dhl-progress-circle">{index + 1}</div>
          </div>
        ))}
      </div>
      <div className="dhl-progress-line">
        <div 
          className="dhl-progress-fill" 
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
        />
      </div>
      <div className="dhl-progress-text">
        {language === 'de' ? `Schritt ${currentStep} von ${totalSteps}` : `Step ${currentStep} of ${totalSteps}`}
      </div>
    </div>
  );
}

export default ProgressIndicator;
