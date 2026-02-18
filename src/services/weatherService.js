import axios from 'axios';
import { WEATHER_API_BASE_URL, WEATHER_API_KEY } from '../api/weatherParams';

const apiClient = axios.create({
    baseURL: WEATHER_API_BASE_URL,
    params: {
        key: WEATHER_API_KEY,
    },
});

export const weatherService = {
    getCurrentWeather: async (location) => {
        try {
            const response = await apiClient.get('/current.json', {
                params: { q: location },
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching current weather:', error);
            throw error;
        }
    },

    getHistoricalWeather: async (location, date) => {
        try {
            const response = await apiClient.get('/history.json', {
                params: { q: location, dt: date },
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching historical weather:', error);
            throw error;
        }
    },

    getMarineWeather: async (location) => {
        try {
            const response = await apiClient.get('/marine.json', {
                params: { q: location },
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching marine weather:', error);
            throw error;
        }
    },

    searchLocations: async (query) => {
        try {
            const response = await apiClient.get('/search.json', {
                params: { q: query },
            });
            return response.data;
        } catch (error) {
            console.error('Error searching locations:', error);
            throw error;
        }
    },

    getForecast: async (location, days = 3) => {
        try {
            const response = await apiClient.get('/forecast.json', {
                params: { q: location, days },
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching forecast:', error);
            throw error;
        }
    }
};
