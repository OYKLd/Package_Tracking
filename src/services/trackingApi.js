// Mock data for package tracking - Côte d'Ivoire
const mockTrackingData = {
  '123456789': {
    trackingNumber: '123456789',
    status: 'En transit',
    statusColor: '#3b82f6',
    lastUpdate: '2024-01-15T14:30:00Z',
    estimatedDelivery: '2024-01-18',
    history: [
      {
        date: '2024-01-15T14:30:00Z',
        location: 'Abidjan, Côte d\'Ivoire',
        status: 'En transit',
        description: 'Colis en route vers le centre de distribution'
      },
      {
        date: '2024-01-15T08:15:00Z',
        location: 'Bouaké, Côte d\'Ivoire',
        status: 'En transit',
        description: 'Départ du centre de tri'
      },
      {
        date: '2024-01-14T16:45:00Z',
        location: 'Bouaké, Côte d\'Ivoire',
        status: 'En transit',
        description: 'Arrivée au centre de tri'
      },
      {
        date: '2024-01-14T09:30:00Z',
        location: 'Yamoussoukro, Côte d\'Ivoire',
        status: 'Expédié',
        description: 'Colis remis au transporteur'
      }
    ]
  },
  '987654321': {
    trackingNumber: '987654321',
    status: 'Livré',
    statusColor: '#10b981',
    lastUpdate: '2024-01-14T10:30:00Z',
    estimatedDelivery: '2024-01-14',
    history: [
      {
        date: '2024-01-14T10:30:00Z',
        location: 'San-Pédro, Côte d\'Ivoire',
        status: 'Livré',
        description: 'Colis livré avec succès'
      },
      {
        date: '2024-01-14T07:15:00Z',
        location: 'San-Pédro, Côte d\'Ivoire',
        status: 'En livraison',
        description: 'Colis chez le livreur'
      },
      {
        date: '2024-01-13T18:00:00Z',
        location: 'San-Pédro, Côte d\'Ivoire',
        status: 'En transit',
        description: 'Arrivée au centre de distribution local'
      },
      {
        date: '2024-01-12T14:00:00Z',
        location: 'Abidjan, Côte d\'Ivoire',
        status: 'Expédié',
        description: 'Expédition initiée'
      }
    ]
  },
  '456789123': {
    trackingNumber: '456789123',
    status: 'En attente',
    statusColor: '#f59e0b',
    lastUpdate: '2024-01-15T09:00:00Z',
    estimatedDelivery: '2024-01-20',
    history: [
      {
        date: '2024-01-15T09:00:00Z',
        location: 'Korhogo, Côte d\'Ivoire',
        status: 'En attente',
        description: 'Colis en attente de traitement'
      },
      {
        date: '2024-01-14T16:30:00Z',
        location: 'Korhogo, Côte d\'Ivoire',
        status: 'Commande confirmée',
        description: 'Commande reçue et confirmée'
      }
    ]
  }
};

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getTrackingInfo = async (trackingNumber) => {
  await delay(800); // Simulate network delay
  
  const data = mockTrackingData[trackingNumber];
  
  if (!data) {
    throw new Error('Numéro de suivi non trouvé');
  }
  
  return data;
};

export const getAllTrackingNumbers = () => {
  return Object.keys(mockTrackingData);
};
