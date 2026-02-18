import React from 'react';
import { Wind, Droplets, Thermometer } from 'lucide-react';

const CurrentWeather = ({ data }) => {
    if (!data) return null;

    // Destructure OWM data
    const { name, sys, main, weather, wind } = data;
    const currentCondition = weather[0];

    return (
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                {name}, {sys.country}
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                {/* Simple live date/time - or rely on dt from API if needed */}
                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' }}>
                <img
                    src={`https://openweathermap.org/img/wn/${currentCondition.icon}@4x.png`}
                    alt={currentCondition.description}
                    style={{ width: '100px', height: '100px' }}
                />
                <div style={{ textAlign: 'left' }}>
                    <h1 className="text-gradient" style={{ fontSize: '4rem', lineHeight: 1 }}>
                        {Math.round(main.temp)}°
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
                        {currentCondition.description}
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
                    <span>{wind.speed} m/s</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Wind</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <Droplets size={24} color="var(--accent-cyan)" />
                    <span>{main.humidity}%</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Humidity</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <Thermometer size={24} color="var(--accent-purple)" />
                    <span>{Math.round(main.feels_like)}°</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Feels Like</span>
                </div>
            </div>
        </div>
    );
};

export default CurrentWeather;
