import React, { useState, useEffect } from 'react';
import TrackingForm from './components/TrackingForm';
import TrackingCard from './components/TrackingCard';
import TrackingTimeline from './components/TrackingTimeline';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import { getTrackingInfo, getAllTrackingNumbers } from './services/trackingApi';
import './App.css';

function App() {
  const [trackingData, setTrackingData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);

  // Load search history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('trackingHistory');
    if (savedHistory) {
      setSearchHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Save search history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('trackingHistory', JSON.stringify(searchHistory));
  }, [searchHistory]);

  const handleSearch = async (trackingNumber) => {
    setIsLoading(true);
    setError(null);
    setTrackingData(null);

    try {
      const data = await getTrackingInfo(trackingNumber);
      setTrackingData(data);

      // Add to search history if not already present
      setSearchHistory(prev => {
        const filtered = prev.filter(num => num !== trackingNumber);
        return [trackingNumber, ...filtered].slice(0, 5); // Keep last 5 searches
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleHistoryClick = (trackingNumber) => {
    handleSearch(trackingNumber);
  };

  const clearHistory = () => {
    setSearchHistory([]);
  };

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1 className="app-title">📦 Suivi de Colis</h1>
          <p className="app-subtitle">Suivez vos colis en temps réel</p>
        </header>

        <TrackingForm onSearch={handleSearch} isLoading={isLoading} />

        {isLoading && <Loader />}

        {error && (
          <ErrorMessage 
            message={error} 
            onRetry={() => {
              const lastSearch = searchHistory[0];
              if (lastSearch) handleSearch(lastSearch);
            }}
          />
        )}

        {trackingData && !isLoading && (
          <div className="tracking-results">
            <TrackingCard trackingData={trackingData} />
            <TrackingTimeline history={trackingData.history} />
          </div>
        )}

        {searchHistory.length > 0 && (
          <div className="search-history">
            <div className="history-header">
              <h3>Recherches récentes</h3>
              <button onClick={clearHistory} className="clear-history">
                Effacer
              </button>
            </div>
            <div className="history-list">
              {searchHistory.map((number, index) => (
                <button
                  key={index}
                  onClick={() => handleHistoryClick(number)}
                  className="history-item"
                >
                  {number}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="demo-info">
          <p>Numéros de démo: 123456789, 987654321, 456789123 (Côte d'Ivoire)</p>
        </div>
      </div>
    </div>
  );
}

export default App;
