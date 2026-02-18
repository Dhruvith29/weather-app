import React from 'react';
import { format } from 'date-fns';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const Forecast = ({ data }) => {
    if (!data || !data.list) return null;

    // Process data for the chart - take every 8th item (24 hours) or just use all for detail
    // Let's us the first 8 items (next 24h) for detailed view or simple daily summary
    // For this "Forecast" view, users often want to see the trend.

    const chartData = data.list.slice(0, 9).map(item => ({
        time: format(new Date(item.dt * 1000), 'HH:mm'),
        temp: Math.round(item.main.temp),
        pop: Math.round(item.pop * 100) // Probability of precipitation
    }));

    const dailyData = data.list.filter((reading) => reading.dt_txt.includes("12:00:00"));

    return (
        <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', textAlign: 'left' }}>Next 24 Hours</h3>
            <div style={{ height: '300px', width: '100%', marginBottom: '3rem' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--accent-cyan)" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="var(--accent-cyan)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--glass-border)" />
                        <XAxis dataKey="time" stroke="var(--text-secondary)" tick={{ fontSize: 12 }} />
                        <YAxis stroke="var(--text-secondary)" unit="°" tick={{ fontSize: 12 }} />
                        <Tooltip
                            contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)' }}
                        />
                        <Area type="monotone" dataKey="temp" stroke="var(--accent-cyan)" fillOpacity={1} fill="url(#colorTemp)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <h3 style={{ marginBottom: '1.5rem', textAlign: 'left' }}>5-Day Forecast</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
                {dailyData.map((day) => (
                    <div key={day.dt} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '1rem',
                        background: 'rgba(255,255,255,0.03)',
                        borderRadius: '1rem'
                    }}>
                        <span style={{ width: '100px', textAlign: 'left', fontWeight: 'bold' }}>
                            {format(new Date(day.dt * 1000), 'EEEE')}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <img
                                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                                alt={day.weather[0].description}
                                style={{ width: '40px', height: '40px' }}
                            />
                            <span style={{ textTransform: 'capitalize', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                {day.weather[0].description}
                            </span>
                        </div>
                        <span style={{ width: '60px', textAlign: 'right', fontWeight: 'bold', fontSize: '1.2rem' }}>
                            {Math.round(day.main.temp)}°
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Forecast;
