import axios from 'axios';

// Crypto API using CoinGecko (no API key needed for basic usage)
const API_URL = 'https://api.coingecko.com/api/v3/coins/markets';

const api = axios.create({
    baseURL: API_URL,
    params: {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: 12,
        page: 1,
        sparkline: false,
    },
});

export const fetchCryptoData = async () => {
    try {
        const response = await api.get('');
        return response.data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

export default api;
