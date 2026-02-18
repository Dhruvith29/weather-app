import React from 'react';
import { CloudSun, CalendarDays, BarChart3 } from 'lucide-react';

const MultiOptionToolbar = ({ activeTab, setActiveTab }) => {
    const tabs = [
        { id: 'current', label: 'Current', icon: CloudSun },
        { id: 'forecast', label: 'Forecast', icon: CalendarDays },
        { id: 'details', label: 'Details', icon: BarChart3 },
    ];

    return (
        <div className="glass-panel" style={{
            display: 'flex',
            justifyContent: 'space-around',
            padding: '0.5rem',
            marginBottom: '2rem',
            borderRadius: '2rem'
        }}>
            {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            background: isActive ? 'var(--accent-blue)' : 'transparent',
                            color: isActive ? 'white' : 'var(--text-secondary)',
                            flex: 1,
                            padding: '0.75rem',
                            borderRadius: '1.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            fontWeight: isActive ? '600' : '400',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <Icon size={20} />
                        {tab.label}
                    </button>
                )
            })}
        </div>
    );
};

export default MultiOptionToolbar;
