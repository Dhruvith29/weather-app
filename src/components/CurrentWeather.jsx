import React from 'react';
import { Wind, Droplets, Thermometer } from 'lucide-react';

const CurrentWeather = ({ data }) => {
    if (!data) return null;

    const { current, location } = data;

    return (
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                {location.name}, {location.country}
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                {location.localtime}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' }}>
                <img
                    src={current.condition.icon}
                    alt={current.condition.text}
                    style={{ width: '100px', height: '100px' }}
                />
                <div style={{ textAlign: 'left' }}>
                    <h1 className="text-gradient" style={{ fontSize: '4rem', lineHeight: 1 }}>
                        {current.temp_c}°C
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
                        {current.condition.text}
                    </p>
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
                gap: '1.5rem',
                marginTop: '2rem'
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <Wind size={24} color="var(--accent-blue)" />
                    <span>{current.wind_kph} km/h</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Wind</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <Droplets size={24} color="var(--accent-cyan)" />
                    <span>{current.humidity}%</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Humidity</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <Thermometer size={24} color="var(--accent-purple)" />
                    <span>{current.feelslike_c}°C</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Feels Like</span>
                </div>
            </div>
        </div>
    );
};

export default CurrentWeather;
