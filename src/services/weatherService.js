import axios from 'axios';
import { WEATHER_API_BASE_URL, WEATHER_API_KEY } from '../api/weatherParams';

const apiClient = axios.create({
    baseURL: WEATHER_API_BASE_URL,
    params: {
        appid: WEATHER_API_KEY,
        units: 'metric', // Use metric by default
    },
});

export const weatherService = {
    getCurrentWeather: async (lat, lon) => {
        try {
            const response = await apiClient.get('/data/2.5/weather', {
                params: { lat, lon },
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching current weather:', error);
            throw error;
        }
    },

    getForecast: async (lat, lon) => {
        try {
            const response = await apiClient.get('/data/2.5/forecast', {
                params: { lat, lon },
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching forecast:', error);
            throw error;
        }
    },

    // Using Direct Geocoding API
    searchLocations: async (query) => {
        try {
            const response = await apiClient.get('/geo/1.0/direct', {
                params: { q: query, limit: 5 },
            });
            return response.data; // Returns array of locations
        } catch (error) {
            console.error('Error searching locations:', error);
            throw error;
        }
    },
};
