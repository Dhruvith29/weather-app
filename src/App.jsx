import { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import MarineWeather from './components/MarineWeather';
import HistoryChart from './components/HistoryChart';
import { weatherService } from './services/weatherService';
import { format, subDays } from 'date-fns';

function App() {
  const [data, setData] = useState({
    current: null,
    marine: null,
    history: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeatherData = async (location) => {
    setLoading(true);
    setError(null);
    try {
      // Fetch current weather
      const currentData = await weatherService.getCurrentWeather(location);

      // Fetch marine weather (using forecast days=1 as marine data is often included or separate endpoint)
      // Note: Marine API might need lat/lon or specific query. Using same location for now.
      const marineData = await weatherService.getMarineWeather(location);

      // Fetch history for last 7 days
      const historyPromises = [];
      for (let i = 1; i <= 7; i++) {
        const date = format(subDays(new Date(), i), 'yyyy-MM-dd');
        historyPromises.push(weatherService.getHistoricalWeather(location, date));
      }

      const historyResponses = await Promise.all(historyPromises);
      const historyData = historyResponses.map(res => ({
        date: res.forecast.forecastday[0].date,
        avgTemp: res.forecast.forecastday[0].day.avgtemp_c,
      })).reverse(); // Oldest first

      setData({
        current: currentData,
        marine: marineData,
        history: historyData,
      });
    } catch (err) {
      console.error(err);
      setError('Failed to fetch weather data. Please check the city name.');
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch for a default city
  useEffect(() => {
    fetchWeatherData('London');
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
          {data.current && <CurrentWeather data={data.current} />}
          {data.marine && <MarineWeather data={data.marine} />}
          {data.history.length > 0 && <HistoryChart data={data.history} />}
        </>
      )}
    </div>
  );
}

export default App;
