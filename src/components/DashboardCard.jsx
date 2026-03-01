import React from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const DashboardCard = ({ coin }) => {
    const { name, image, symbol, current_price, price_change_percentage_24h, market_cap } = coin;
    const isPositive = price_change_percentage_24h >= 0;

    return (
        <div className="glass" style={{
            padding: '1.5rem',
            borderRadius: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            transition: 'all 0.3s ease',
            cursor: 'default',
            position: 'relative',
            overflow: 'hidden'
        }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = 'hsla(262, 83%, 58%, 0.4)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.borderColor = 'hsla(262, 30%, 20%, 0.5)';
            }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <img src={image} alt={name} style={{ width: '48px', height: '48px' }} />
                <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{name}</h3>
                    <span style={{ fontSize: '0.875rem', color: 'hsla(262, 10%, 60%, 1)', textTransform: 'uppercase' }}>{symbol}</span>
                </div>
            </div>

            <div style={{ marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '1.875rem', fontWeight: '700' }}>
                    <DollarSign size={24} style={{ color: 'hsla(262, 83%, 58%, 1)' }} />
                    {current_price.toLocaleString()}
                </div>
                <p style={{ fontSize: '0.875rem', color: 'hsla(262, 10%, 60%, 1)', marginTop: '0.25rem' }}>
                    Market Cap: ${market_cap.toLocaleString()}
                </p>
            </div>

            <div style={{
                marginTop: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: isPositive ? 'hsl(var(--success))' : 'hsl(var(--error))',
                fontWeight: '600'
            }}>
                {isPositive ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                {Math.abs(price_change_percentage_24h).toFixed(2)}%
                <span style={{ fontSize: '0.75rem', color: 'hsla(262, 10%, 60%, 1)', marginLeft: '0.25rem' }}>(24h)</span>
            </div>

            {/* Subtle indicator decoration */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '4px',
                backgroundColor: isPositive ? 'hsl(var(--success))' : 'hsl(var(--error))',
                opacity: 0.3
            }}></div>
        </div>
    );
};

export default DashboardCard;
