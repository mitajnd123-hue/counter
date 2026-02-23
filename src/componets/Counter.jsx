import React, { useState, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import ThemeToggle from "./ThemeToggle";
import { useToast } from "../components/Toast";

function Counter() {
    const [counters, setCounters] = useLocalStorage("counters", [
        { id: 1, name: "Main Counter", value: 0, step: 1, min: null, max: null, history: [] }
    ]);
    const [selectedId, setSelectedId] = useState(1);
    const [newCounterName, setNewCounterName] = useState("");
    const [autoIncrement, setAutoIncrement] = useState(null);
    const [showStats, setShowStats] = useState(false);
    const [theme, setTheme] = useState("light");
    const [showHistory, setShowHistory] = useState(false);
    const [showExport, setShowExport] = useState(false);
    const toast = useToast();

    const selectedCounter = counters.find(c => c.id === selectedId) || counters[0];

    // Auto-increment effect
    useEffect(() => {
        let interval;
        if (autoIncrement && selectedCounter) {
            interval = setInterval(() => {
                updateCounter(selectedId, selectedCounter.value + selectedCounter.step);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [autoIncrement, selectedId, selectedCounter]);

    const updateCounter = (id, newValue, notify = true) => {
        setCounters(prev => prev.map(counter => {
            if (counter.id === id) {
                let value = newValue;
                if (counter.min !== null && value < counter.min) value = counter.min;
                if (counter.max !== null && value > counter.max) value = counter.max;
                // Only update if value actually changes
                if (value !== counter.value) {
                    if (notify) toast.success(`Value updated to ${value}`);
                    return {
                        ...counter,
                        value,
                        history: [...counter.history.slice(-9), { value, timestamp: Date.now() }]
                    };
                } else {
                    return counter;
                }
            }
            return counter;
        }));
    };

    const addCounter = () => {
        if (newCounterName.trim()) {
            setCounters(prev => [...prev, {
                id: Date.now(),
                name: newCounterName,
                value: 0,
                step: 1,
                min: null,
                max: null,
                history: []
            }]);
            toast.success("New counter added!");
            setNewCounterName("");
        }
    };

    const deleteCounter = (id) => {
        if (counters.length > 1) {
            setCounters(prev => prev.filter(c => c.id !== id));
            if (selectedId === id) setSelectedId(counters[0].id);
            toast.warning("Counter deleted!");
        }
    };

    const updateSettings = (id, settings) => {
        setCounters(prev => prev.map(c => 
            c.id === id ? { ...c, ...settings } : c
        ));
    };

    const resetCounter = (id) => {
        updateCounter(id, 0);
        toast.info("Counter reset!");
    };

    const undo = () => {
        if (selectedCounter.history.length > 1) {
            const previousValue = selectedCounter.history[selectedCounter.history.length - 2].value;
            updateCounter(selectedId, previousValue);
            toast.info("Undo performed!");
        }
    };

    const getStats = () => {
        const values = selectedCounter.history.map(h => h.value);
        return {
            total: values.reduce((a, b) => a + b, 0),
            average: values.length ? (values.reduce((a, b) => a + b, 0) / values.length).toFixed(2) : 0,
            highest: values.length ? Math.max(...values) : 0,
            lowest: values.length ? Math.min(...values) : 0,
            changes: selectedCounter.history.length
        };
    };

    // Theme toggle handler
    const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

    // Copy/share handler
    const copyValue = () => {
        navigator.clipboard.writeText(String(selectedCounter.value));
        toast.success("Counter value copied!");
    };

    // Export handler
    const exportCounters = () => {
        const data = JSON.stringify(counters, null, 2);
        navigator.clipboard.writeText(data);
        toast.success("Counters exported to clipboard!");
    };

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.ctrlKey && e.key === "z") undo();
            if (e.ctrlKey && e.key === "c") copyValue();
            if (e.ctrlKey && e.key === "e") exportCounters();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedCounter]);

    return (
        <div className={`page ${theme}`}>
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <div className="content-box">
                <h2 className="page-title">⚡Counter</h2>

                {/* Counter Selector */}
                <div style={styles.tabContainer}>
                    {counters.map(counter => (
                        <div key={counter.id} style={styles.tabWrapper}>
                            <button
                                onClick={() => setSelectedId(counter.id)}
                                style={{
                                    ...styles.tab,
                                    ...(selectedId === counter.id ? styles.activeTab : {})
                                }}
                            >
                                {counter.name}
                            </button>
                            {counters.length > 1 && (
                                <button
                                    onClick={() => deleteCounter(counter.id)}
                                    style={styles.deleteTab}
                                >
                                    ×
                                </button>
                            )}
                        </div>
                    ))}
                    
                    {/* Add New Counter */}
                    <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '1rem' }}>
                        <input
                            type="text"
                            value={newCounterName}
                            onChange={(e) => setNewCounterName(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && addCounter()}
                            placeholder="New counter name"
                            style={styles.input}
                        />
                        <button onClick={addCounter} style={styles.addButton}>
                            + Add
                        </button>
                    </div>
                </div>

                {/* Main Counter Display */}
                <div style={styles.counterContainer}>
                    <div style={styles.countDisplay}>
                        {selectedCounter.value}
                        <button onClick={copyValue} style={{marginLeft: '1rem', fontSize: '1.2rem'}}>📋</button>
                        <button onClick={() => setShowHistory(!showHistory)} style={{marginLeft: '1rem', fontSize: '1.2rem'}}>🕒</button>
                        <button onClick={() => setShowExport(!showExport)} style={{marginLeft: '1rem', fontSize: '1.2rem'}}>⬇️</button>
                    </div>

                    {/* Main Controls */}
                    <div style={styles.buttonGroup}>
                        <button 
                            onClick={() => updateCounter(selectedId, selectedCounter.value - selectedCounter.step)}
                            style={{...styles.button, ...styles.decrementBtn}}
                        >
                            − {selectedCounter.step}
                        </button>
                        <button 
                            onClick={() => resetCounter(selectedId)}
                            style={styles.resetButton}
                        >
                            🔄 Reset
                        </button>
                        <button 
                            onClick={() => updateCounter(selectedId, selectedCounter.value + selectedCounter.step)}
                            style={{...styles.button, ...styles.incrementBtn}}
                        >
                            + {selectedCounter.step}
                        </button>
                    </div>

                    {/* Quick Buttons */}
                    <div style={styles.quickButtons}>
                        <button onClick={() => updateCounter(selectedId, selectedCounter.value + 10)} style={styles.quickBtn}>+10</button>
                        <button onClick={() => updateCounter(selectedId, selectedCounter.value + 100)} style={styles.quickBtn}>+100</button>
                        <button onClick={() => updateCounter(selectedId, selectedCounter.value - 10)} style={styles.quickBtn}>-10</button>
                        <button onClick={() => updateCounter(selectedId, selectedCounter.value - 100)} style={styles.quickBtn}>-100</button>
                    </div>

                    {/* Advanced Controls */}
                    <div style={styles.controlsGrid}>
                        {/* Step Control */}
                        <div style={styles.controlGroup}>
                            <label style={styles.label}>Step Size</label>
                            <input
                                type="number"
                                value={selectedCounter.step}
                                onChange={(e) => updateSettings(selectedId, { step: parseInt(e.target.value) || 1 })}
                                style={styles.numberInput}
                                min="1"
                            />
                        </div>

                        {/* Min Limit */}
                        <div style={styles.controlGroup}>
                            <label style={styles.label}>Min Limit</label>
                            <input
                                type="number"
                                value={selectedCounter.min === null ? "" : selectedCounter.min}
                                onChange={(e) => updateSettings(selectedId, { min: e.target.value === "" ? null : parseInt(e.target.value) })}
                                placeholder="No limit"
                                style={styles.numberInput}
                            />
                        </div>

                        {/* Max Limit */}
                        <div style={styles.controlGroup}>
                            <label style={styles.label}>Max Limit</label>
                            <input
                                type="number"
                                value={selectedCounter.max === null ? "" : selectedCounter.max}
                                onChange={(e) => updateSettings(selectedId, { max: e.target.value === "" ? null : parseInt(e.target.value) })}
                                placeholder="No limit"
                                style={styles.numberInput}
                            />
                        </div>

                        {/* Set Value */}
                        <div style={styles.controlGroup}>
                            <label style={styles.label}>Set Value</label>
                            <input
                                type="number"
                                onKeyPress={(e) => {
                                    if (e.key === 'Enter') {
                                        updateCounter(selectedId, parseInt(e.target.value) || 0);
                                        e.target.value = "";
                                    }
                                }}
                                placeholder="Enter & press ↵"
                                style={styles.numberInput}
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div style={styles.actionButtons}>
                        <button 
                            onClick={undo}
                            disabled={selectedCounter.history.length <= 1}
                            style={{
                                ...styles.actionBtn,
                                opacity: selectedCounter.history.length <= 1 ? 0.5 : 1,
                                cursor: selectedCounter.history.length <= 1 ? 'not-allowed' : 'pointer'
                            }}
                        >
                            ↩️ Undo (Ctrl+Z)
                        </button>
                        <button onClick={copyValue} style={styles.actionBtn}>📋 Copy (Ctrl+C)</button>
                        <button onClick={exportCounters} style={styles.actionBtn}>⬇️ Export (Ctrl+E)</button>
                        
                        <button 
                            onClick={() => setAutoIncrement(!autoIncrement)}
                            style={{
                                ...styles.actionBtn,
                                background: autoIncrement ? '#ef4444' : '#10b981'
                            }}
                        >
                            {autoIncrement ? '⏸️ Stop Auto' : '▶️ Auto +1/s'}
                        </button>

                        <button 
                            onClick={() => setShowStats(!showStats)}
                            style={styles.actionBtn}
                        >
                            📊 Stats
                        </button>
                    </div>

                    {/* Statistics Panel */}
                    {showStats && (
                        <div style={styles.statsPanel}>
                            <h3 style={styles.statsTitle}>📊 Statistics</h3>
                            <div style={styles.statsGrid}>
                                <div style={styles.statCard}>
                                    <div style={styles.statValue}>{getStats().total}</div>
                                    <div style={styles.statLabel}>Total Sum</div>
                                </div>
                                <div style={styles.statCard}>
                                    <div style={styles.statValue}>{getStats().average}</div>
                                    <div style={styles.statLabel}>Average</div>
                                </div>
                                <div style={styles.statCard}>
                                    <div style={styles.statValue}>{getStats().highest}</div>
                                    <div style={styles.statLabel}>Highest</div>
                                </div>
                                <div style={styles.statCard}>
                                    <div style={styles.statValue}>{getStats().lowest}</div>
                                    <div style={styles.statLabel}>Lowest</div>
                                </div>
                                <div style={styles.statCard}>
                                    <div style={styles.statValue}>{getStats().changes}</div>
                                    <div style={styles.statLabel}>Changes</div>
                                </div>
                            </div>
                        </div>
                    )}
                    {/* History Panel */}
                    {showHistory && (
                        <div style={styles.statsPanel}>
                            <h3 style={styles.statsTitle}>🕒 History</h3>
                            <ul style={{maxHeight: '200px', overflowY: 'auto'}}>
                                {selectedCounter.history.map((h, idx) => (
                                    <li key={idx} style={{marginBottom: '0.5rem'}}>
                                        {new Date(h.timestamp).toLocaleString()} : {h.value}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {/* Export Panel */}
                    {showExport && (
                        <div style={styles.statsPanel}>
                            <h3 style={styles.statsTitle}>⬇️ Exported Data</h3>
                            <pre style={{maxHeight: '200px', overflowY: 'auto', background: '#eee', padding: '1rem'}}>
                                {JSON.stringify(counters, null, 2)}
                            </pre>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

const styles = {
    tabContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.5rem',
        marginBottom: '2rem',
        padding: '1rem',
        background: '#f8f9fa',
        borderRadius: '10px',
        alignItems: 'center'
    },
    tabWrapper: {
        display: 'flex',
        gap: '0.25rem',
        alignItems: 'center'
    },
    tab: {
        padding: '0.6rem 1.2rem',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        background: 'white',
        color: '#666',
        fontWeight: '600',
        fontSize: '0.9rem',
        transition: 'all 0.3s'
    },
    activeTab: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        boxShadow: '0 2px 8px rgba(102, 126, 234, 0.3)'
    },
    deleteTab: {
        padding: '0.4rem 0.6rem',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        background: '#ef4444',
        color: 'white',
        fontSize: '1.2rem',
        fontWeight: 'bold',
        lineHeight: 1
    },
    input: {
        padding: '0.6rem 1rem',
        border: '2px solid #e0e0e0',
        borderRadius: '8px',
        fontSize: '0.9rem',
        outline: 'none',
        minWidth: '160px'
    },
    addButton: {
        padding: '0.6rem 1.2rem',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        background: '#10b981',
        color: 'white',
        fontWeight: '600',
        fontSize: '0.9rem'
    },
    counterContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        padding: '2rem 0'
    },
    countDisplay: {
        fontSize: '6rem',
        fontWeight: 'bold',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        padding: '2rem 3rem',
        backgroundColor: '#f8f9fa',
        borderRadius: '20px',
        minWidth: '200px',
        textAlign: 'center',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        animation: 'pulse 0.3s ease',
        border: '3px solid #e0e7ff'
    },
    buttonGroup: {
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap',
        justifyContent: 'center'
    },
    button: {
        fontSize: '1.5rem',
        padding: '1rem 2.5rem',
        minWidth: '120px',
        fontWeight: 'bold',
        borderRadius: '12px',
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        color: 'white'
    },
    incrementBtn: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    decrementBtn: {
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    resetButton: {
        fontSize: '1rem',
        padding: '1rem 2rem',
        minWidth: '120px',
        fontWeight: 'bold',
        borderRadius: '12px',
        border: 'none',
        cursor: 'pointer',
        background: '#6c757d',
        color: 'white',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
    },
    quickButtons: {
        display: 'flex',
        gap: '0.5rem',
        flexWrap: 'wrap',
        justifyContent: 'center'
    },
    quickBtn: {
        padding: '0.5rem 1rem',
        border: '2px solid #e0e0e0',
        borderRadius: '8px',
        cursor: 'pointer',
        background: 'white',
        fontSize: '0.9rem',
        fontWeight: '600',
        color: '#667eea',
        transition: 'all 0.3s'
    },
    controlsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        width: '100%',
        maxWidth: '900px',
        marginTop: '1rem'
    },
    controlGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem'
    },
    label: {
        fontSize: '0.85rem',
        fontWeight: '600',
        color: '#555'
    },
    numberInput: {
        padding: '0.6rem',
        border: '2px solid #e0e0e0',
        borderRadius: '8px',
        fontSize: '0.9rem',
        outline: 'none',
        width: '100%'
    },
    actionButtons: {
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginTop: '1rem'
    },
    actionBtn: {
        padding: '0.7rem 1.5rem',
        border: 'none',
        borderRadius: '10px',
        cursor: 'pointer',
        background: '#667eea',
        color: 'white',
        fontWeight: '600',
        fontSize: '0.95rem',
        transition: 'all 0.3s',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    statsPanel: {
        width: '100%',
        maxWidth: '900px',
        background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
        padding: '2rem',
        borderRadius: '15px',
        marginTop: '1rem',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
    },
    statsTitle: {
        fontSize: '1.5rem',
        marginBottom: '1.5rem',
        textAlign: 'center',
        color: '#2c3e50'
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '1rem'
    },
    statCard: {
        background: 'white',
        padding: '1.5rem',
        borderRadius: '12px',
        textAlign: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    statValue: {
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#667eea',
        marginBottom: '0.5rem'
    },
    statLabel: {
        fontSize: '0.85rem',
        color: '#666',
        fontWeight: '600'
    }
};

export default Counter;