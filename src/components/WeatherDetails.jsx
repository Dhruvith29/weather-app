import React from 'react';
import { Wind, Droplets, Gauge, Eye, Sunrise, Sunset } from 'lucide-react';
import { format } from 'date-fns';

const WeatherDetails = ({ data }) => {
    if (!data) return null;
    const { main, wind, visibility, sys } = data;

    const details = [
        { icon: Droplets, label: 'Humidity', value: `${main.humidity}%`, color: 'var(--accent-cyan)' },
        { icon: Gauge, label: 'Pressure', value: `${main.pressure} hPa`, color: 'var(--accent-purple)' },
        { icon: Wind, label: 'Wind Speed', value: `${wind.speed} m/s`, color: 'var(--accent-blue)' },
        { icon: Eye, label: 'Visibility', value: `${(visibility / 1000).toFixed(1)} km`, color: 'var(--text-primary)' },
        { icon: Sunrise, label: 'Sunrise', value: format(new Date(sys.sunrise * 1000), 'HH:mm'), color: '#fbbf24' },
        { icon: Sunset, label: 'Sunset', value: format(new Date(sys.sunset * 1000), 'HH:mm'), color: '#f97316' },
    ];

    return (
        <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '2rem', textAlign: 'left' }}>Current Conditions</h3>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '1.5rem'
            }}>
                {details.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <div key={index} className="card-item" style={{ alignItems: 'center', textAlign: 'center' }}>
                            <div style={{
                                background: 'rgba(255,255,255,0.05)',
                                padding: '1rem',
                                borderRadius: '50%',
                                marginBottom: '0.5rem'
                            }}>
                                <Icon color={item.color} size={24} />
                            </div>
                            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{item.value}</span>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{item.label}</span>
                        </div>
                    )
                })}
            </div>
        </div>
    );
};

export default WeatherDetails;
