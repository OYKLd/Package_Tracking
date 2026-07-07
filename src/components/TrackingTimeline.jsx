import React from 'react';

const TrackingTimeline = ({ history }) => {
  if (!history || history.length === 0) return null;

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

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'livré':
        return '#10b981';
      case 'en transit':
      case 'en livraison':
        return '#3b82f6';
      case 'en attente':
        return '#f59e0b';
      case 'expédié':
      case 'commande confirmée':
        return '#6366f1';
      default:
        return '#6b7280';
    }
  };

  return (
    <div className="tracking-timeline">
      <h3 className="timeline-title">Historique du parcours</h3>
      <div className="timeline">
        {history.map((event, index) => (
          <div key={index} className="timeline-item">
            <div 
              className="timeline-dot"
              style={{ backgroundColor: getStatusColor(event.status) }}
            />
            <div className="timeline-content">
              <div className="timeline-header">
                <span className="timeline-status">{event.status}</span>
                <span className="timeline-date">{formatDate(event.date)}</span>
              </div>
              <div className="timeline-location">{event.location}</div>
              <div className="timeline-description">{event.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrackingTimeline;
