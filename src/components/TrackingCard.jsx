import React from 'react';

const TrackingCard = ({ trackingData }) => {
  if (!trackingData) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="tracking-card">
      <div className="card-header">
        <div className="tracking-number">
          <span className="label">Numéro de suivi</span>
          <span className="value">{trackingData.trackingNumber}</span>
        </div>
        <div 
          className="status-badge"
          style={{ backgroundColor: trackingData.statusColor }}
        >
          {trackingData.status}
        </div>
      </div>

      <div className="card-info">
        <div className="info-item">
          <span className="info-label">Dernière mise à jour</span>
          <span className="info-value">{formatDate(trackingData.lastUpdate)}</span>
        </div>
        {trackingData.estimatedDelivery && (
          <div className="info-item">
            <span className="info-label">Livraison estimée</span>
            <span className="info-value">{formatDate(trackingData.estimatedDelivery)}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackingCard;
