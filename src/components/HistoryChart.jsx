import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const HistoryChart = ({ data }) => {
    if (!data || data.length === 0) return null;

    return (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem', height: '400px' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Historical Temperature (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="date" stroke="var(--text-secondary)" />
                    <YAxis stroke="var(--text-secondary)" unit="°C" />
                    <Tooltip
                        contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)' }}
                        itemStyle={{ color: 'var(--text-primary)' }}
                    />
                    <Area type="monotone" dataKey="avgTemp" stroke="var(--accent-cyan)" fillOpacity={1} fill="url(#colorTemp)" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default HistoryChart;
