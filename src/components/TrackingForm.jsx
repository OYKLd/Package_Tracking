import React, { useState } from 'react';

const TrackingForm = ({ onSearch, isLoading }) => {
  const [trackingNumber, setTrackingNumber] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      onSearch(trackingNumber.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="tracking-form">
      <div className="form-group">
        <input
          type="text"
          value={trackingNumber}
          onChange={(e) => setTrackingNumber(e.target.value)}
          placeholder="Entrez votre numéro de suivi..."
          className="tracking-input"
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className="search-button"
          disabled={isLoading || !trackingNumber.trim()}
        >
          {isLoading ? 'Recherche...' : 'Suivre'}
        </button>
      </div>
    </form>
  );
};

export default TrackingForm;
