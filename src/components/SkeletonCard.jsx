import React from 'react';

const SkeletonCard = () => {
    return (
        <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', height: '240px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div className="skeleton" style={{ width: '48px', height: '48px', borderRadius: '50%' }}></div>
                <div className="skeleton" style={{ width: '100px', height: '1.25rem' }}></div>
            </div>
            <div className="skeleton" style={{ width: '100%', height: '2rem' }}></div>
            <div className="skeleton" style={{ width: '80%', height: '1rem' }}></div>
            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between' }}>
                <div className="skeleton" style={{ width: '40%', height: '1.5rem' }}></div>
                <div className="skeleton" style={{ width: '30%', height: '1.5rem' }}></div>
            </div>
        </div>
    );
};

export default SkeletonCard;
