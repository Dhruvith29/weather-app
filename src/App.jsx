import { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import WeatherDetails from './components/WeatherDetails';
import MultiOptionToolbar from './components/MultiOptionToolbar';
import { weatherService } from './services/weatherService';

function App() {
  const [data, setData] = useState({
    current: null,
    forecast: null,
  });
  const [activeTab, setActiveTab] = useState('current');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeatherData = async (searchParams) => {
    setLoading(true);
    setError(null);
    try {
      let lat, lon;

      // Handle both string query (fallback) and object (from autocomplete)
      if (typeof searchParams === 'string') {
        // If it's a string, we might need to search first to get lat/lon
        // But our service search returns an array.
        // Let's try to get the first result from search
        const results = await weatherService.searchLocations(searchParams);
        if (results && results.length > 0) {
          lat = results[0].lat;
          lon = results[0].lon;
        } else {
          throw new Error('City not found');
        }
      } else {
        lat = searchParams.lat;
        lon = searchParams.lon;
      }

      // Parallel fetch for snappy feel
      const [currentData, forecastData] = await Promise.all([
        weatherService.getCurrentWeather(lat, lon),
        weatherService.getForecast(lat, lon)
      ]);

      setData({
        current: currentData,
        forecast: forecastData,
      });
    } catch (err) {
      console.error(err);
      setError('Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch for a default city (London)
  useEffect(() => {
    // London coordinates
    fetchWeatherData({ lat: 51.5074, lon: -0.1278 });
  }, []);

  return (
    <div className="container">
      <header>
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
          Atmosphere
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Advanced Weather Intelligence
        </p>
        <SearchBar onSearch={fetchWeatherData} />
      </header>

      {error && (
        <div className="glass-panel" style={{ padding: '1rem', color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
          {error}
        </div>
      )}

      {loading ? (
        <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center' }}>
          <div className="loading-spinner"></div>
          <p>Loading weather data...</p>
        </div>
      ) : (
        <>
          {data.current && (
            <>
              <MultiOptionToolbar activeTab={activeTab} setActiveTab={setActiveTab} />

              <div className="content-area">
                {activeTab === 'current' && <CurrentWeather data={data.current} />}
                {activeTab === 'forecast' && <Forecast data={data.forecast} />}
                {activeTab === 'details' && <WeatherDetails data={data.current} />}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default App;
