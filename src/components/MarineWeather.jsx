import React from 'react';
import { Waves, Wind, Compass } from 'lucide-react';

const MarineWeather = ({ data }) => {
    // WeatherAPI marine data structure is a bit different, often under forecast.forecastday
    if (!data || !data.forecast || !data.forecast.forecastday) return null;

    const marineDay = data.forecast.forecastday[0];
    const hourly = marineDay.hour;

    // Get current hour's marine data appx.
    const currentHour = new Date().getHours();
    const currentMarine = hourly[currentHour];

    return (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '1.5rem' }}>
                <Waves color="var(--accent-cyan)" />
                Marine Conditions
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem' }}>
                <div className="card-item">
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Water Temp</span>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-blue)' }}>
                        {currentMarine.water_temp_c || '--'}°C
                    </div>
                </div>

                <div className="card-item">
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Swell Height</span>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-cyan)' }}>
                        {currentMarine.swell_ht_mt || '--'}m
                    </div>
                </div>

                <div className="card-item">
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Swell Period</span>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-purple)' }}>
                        {currentMarine.swell_period_secs || '--'}s
                    </div>
                </div>

                <div className="card-item">
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Visibility</span>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                        {currentMarine.vis_km} km
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MarineWeather;
