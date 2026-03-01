import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SkeletonCard from './SkeletonCard';
import DashboardCard from './DashboardCard';
import { RefreshCcw, AlertCircle, TrendingUp } from 'lucide-react';

const Dashboard = () => {
    const [coins, setCoins] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchCryptoData = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await axios.get(
                'https://api.coingecko.com/api/v3/coins/markets',
                {
                    params: {
                        vs_currency: 'usd',
                        order: 'market_cap_desc',
                        per_page: 12,
                        page: 1,
                        sparkline: false,
                    },
                }
            );
            setCoins(response.data);
        } catch (err) {
            console.error('API Error:', err);
            setError(
                err.response?.status === 429
                    ? 'Too many requests. Please wait a moment.'
                    : 'Failed to fetch market data. Please try again later.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCryptoData();
        // Optional: Refresh data every 60 seconds
        const interval = setInterval(fetchCryptoData, 60000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="container" style={{ padding: '3rem 1.5rem', minHeight: '100vh', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexDirection: 'row',
                gap: '1rem',
                flexWrap: 'wrap'
            }}>
                <div>
                    <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: 'hsl(var(--foreground))' }}>Crypto Dashboard</h1>
                    <p style={{ color: 'hsla(262, 10%, 60%, 1)', fontSize: '1.125rem', marginTop: '0.25rem' }}>
                        Real-time market insights from Coingecko
                    </p>
                </div>
                <button
                    onClick={fetchCryptoData}
                    disabled={isLoading}
                    className="btn-primary"
                    style={{ cursor: isLoading ? 'not-allowed' : 'pointer', opacity: isLoading ? 0.7 : 1 }}
                >
                    <RefreshCcw size={20} className={isLoading ? 'animate-spin' : ''} />
                    {isLoading ? 'Updating...' : 'Refresh'}
                </button>
            </header>

            {error ? (
                <div
                    className="glass"
                    style={{
                        padding: '2rem',
                        borderRadius: '1.25rem',
                        backgroundColor: 'hsla(0, 84%, 60%, 0.1)',
                        borderColor: 'hsla(0, 84%, 60%, 0.3)',
                        color: 'hsl(var(--error))',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '1rem',
                        textAlign: 'center'
                    }}
                >
                    <AlertCircle size={48} />
                    <div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Market Data Unavailable</h3>
                        <p style={{ opacity: 0.8, marginTop: '0.5rem' }}>{error}</p>
                    </div>
                    <button
                        onClick={fetchCryptoData}
                        className="btn-primary"
                        style={{ backgroundColor: 'hsl(var(--error))', marginTop: '1rem' }}
                    >
                        Try Again
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 grid-cols-2 grid-cols-3 grid-cols-4">
                    {isLoading && coins.length === 0 ? (
                        Array(12).fill(0).map((_, i) => <SkeletonCard key={i} />)
                    ) : (
                        coins.map((coin) => (
                            <DashboardCard key={coin.id} coin={coin} />
                        ))
                    )}
                </div>
            )}

            {/* Footer / Stats bar */}
            <footer style={{
                marginTop: 'auto',
                padding: '2rem 0',
                borderTop: '1px solid hsla(262, 30%, 15%, 1)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                opacity: 0.6,
                fontSize: '0.875rem'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <TrendingUp size={16} />
                    Powered by Coingecko v3 API
                </div>
                <div>Coingecko real Power</div>
            </footer>

            {/* Animation Styles */}
            <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
        </div>
    );
};

export default Dashboard;
