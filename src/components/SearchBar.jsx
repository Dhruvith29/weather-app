import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin } from 'lucide-react';
import { weatherService } from '../services/weatherService';

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const wrapperRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (query.length < 3) {
                setSuggestions([]);
                return;
            }
            try {
                const results = await weatherService.searchLocations(query);
                setSuggestions(results);
                setShowSuggestions(true);
            } catch (error) {
                console.error("Autosuggest error:", error);
            }
        };

        const timeoutId = setTimeout(fetchSuggestions, 300);
        return () => clearTimeout(timeoutId);
    }, [query]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            // Default to search by text if manually submitted, 
            // but ideally user selects from dropdown for lat/lon precision.
            // We'll pass the string to onSearch which can try to resolve it or just pass it to API (if API supported q=Name)
            // OWM Weather endpoint supports q=Name, but better to use lat/lon.
            // For now, let's just pass the query string and let App.jsx handle it (likely via a fresh search)
            // OR better: auto-select first suggestion if available.
            if (suggestions.length > 0) {
                handleSelect(suggestions[0]);
            } else {
                // Fallback for simple query if no suggestions
                // but our service expects lat/lon for getWeather. 
                // We'll assume App.jsx can handle a string query by doing a search first.
                onSearch(query);
            }
            setShowSuggestions(false);
        }
    };

    const handleSelect = (location) => {
        setQuery(`${location.name}, ${location.country}`);
        onSearch(location); // Pass the entire location object (with lat/lon)
        setShowSuggestions(false);
    };

    return (
        <div ref={wrapperRef} style={{ position: 'relative', width: '100%', maxWidth: '500px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setShowSuggestions(true);
                    }}
                    placeholder="Search for a city..."
                    className="glass-panel"
                    style={{
                        width: '100%',
                        padding: '1rem 3rem 1rem 1.5rem',
                        color: 'var(--text-primary)',
                        fontSize: '1.1rem',
                        outline: 'none',
                        borderRadius: showSuggestions && suggestions.length > 0 ? '1rem 1rem 0 0' : '1rem',
                        borderBottom: showSuggestions && suggestions.length > 0 ? '1px solid var(--glass-border)' : '1px solid var(--glass-border)',
                    }}
                />
                <button
                    type="submit"
                    style={{
                        position: 'absolute',
                        right: '0.5rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'transparent',
                        color: 'var(--text-secondary)',
                        padding: '0.5rem',
                    }}
                >
                    <Search size={24} />
                </button>
            </form>

            {showSuggestions && suggestions.length > 0 && (
                <ul className="glass-panel" style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    borderRadius: '0 0 1rem 1rem',
                    maxHeight: '300px',
                    overflowY: 'auto',
                    zIndex: 10,
                    borderTop: 'none',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
                    background: 'rgba(30, 41, 59, 0.95)' // Slightly more opaque for readability
                }}>
                    {suggestions.map((item, index) => (
                        <li
                            key={`${item.lat}-${item.lon}-${index}`}
                            onClick={() => handleSelect(item)}
                            style={{
                                padding: '1rem 1.5rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                borderBottom: '1px solid rgba(255,255,255,0.05)',
                                transition: 'background 0.2s',
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                            <MapPin size={16} color="var(--accent-cyan)" />
                            <div>
                                <span style={{ display: 'block', color: 'var(--text-primary)' }}>{item.name}</span>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    {item.state ? `${item.state}, ` : ''}{item.country}
                                </span>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default SearchBar;
