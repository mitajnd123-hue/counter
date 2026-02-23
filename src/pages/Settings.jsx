import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import useLocalStorage from "../hooks/useLocalStorage";
import { useToast } from "../components/Toast";

function Settings() {
  const { user } = useAuth();
  const toast = useToast();
  const [settings, setSettings] = useLocalStorage("appSettings", {
    notifications: true,
    emailNotifications: false,
    autoSave: true,
    theme: 'light',
    language: 'en',
    timezone: 'UTC'
  });

  const handleToggle = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    toast.success('Setting updated successfully!');
  };

  const handleSelect = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    toast.success('Setting updated successfully!');
  };

  const handleExportData = () => {
    const todos = localStorage.getItem('todos');
    const profile = localStorage.getItem('profileData');
    
    const exportData = {
      todos: JSON.parse(todos || '[]'),
      profile: JSON.parse(profile || '{}'),
      settings: settings,
      exportedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `react-app-backup-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    toast.success('Data exported successfully!');
  };

  const handleImportData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          
          if (data.todos) localStorage.setItem('todos', JSON.stringify(data.todos));
          if (data.profile) localStorage.setItem('profileData', JSON.stringify(data.profile));
          if (data.settings) setSettings(data.settings);
          
          toast.success('Data imported successfully!');
          setTimeout(() => window.location.reload(), 1500);
        } catch (error) {
          toast.error('Failed to import data. Invalid file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleClearData = () => {
    if (window.confirm('⚠️ Are you sure you want to clear all app data? This cannot be undone!')) {
      localStorage.removeItem('todos');
      localStorage.removeItem('profileData');
      localStorage.removeItem('appSettings');
      toast.warning('All app data cleared!');
      setTimeout(() => window.location.reload(), 1500);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>⚙️ Settings</h1>
        <p style={styles.subtitle}>Manage your application preferences</p>
      </div>

      {/* Notifications */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>🔔 Notifications</h3>
        
        <div style={styles.settingItem}>
          <div style={styles.settingInfo}>
            <div style={styles.settingLabel}>Push Notifications</div>
            <div style={styles.settingDesc}>Receive notifications for updates</div>
          </div>
          <label style={styles.toggle}>
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={() => handleToggle('notifications')}
              style={styles.checkbox}
            />
            <span style={styles.slider}></span>
          </label>
        </div>

        <div style={styles.settingItem}>
          <div style={styles.settingInfo}>
            <div style={styles.settingLabel}>Email Notifications</div>
            <div style={styles.settingDesc}>Get email updates about your tasks</div>
          </div>
          <label style={styles.toggle}>
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={() => handleToggle('emailNotifications')}
              style={styles.checkbox}
            />
            <span style={styles.slider}></span>
          </label>
        </div>
      </div>

      {/* Preferences */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>🎨 Preferences</h3>
        
        <div style={styles.settingItem}>
          <div style={styles.settingInfo}>
            <div style={styles.settingLabel}>Auto Save</div>
            <div style={styles.settingDesc}>Automatically save changes</div>
          </div>
          <label style={styles.toggle}>
            <input
              type="checkbox"
              checked={settings.autoSave}
              onChange={() => handleToggle('autoSave')}
              style={styles.checkbox}
            />
            <span style={styles.slider}></span>
          </label>
        </div>

        <div style={styles.settingItem}>
          <div style={styles.settingInfo}>
            <div style={styles.settingLabel}>Language</div>
            <div style={styles.settingDesc}>Select your preferred language</div>
          </div>
          <select
            value={settings.language}
            onChange={(e) => handleSelect('language', e.target.value)}
            style={styles.select}
          >
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
          </select>
        </div>

        <div style={styles.settingItem}>
          <div style={styles.settingInfo}>
            <div style={styles.settingLabel}>Timezone</div>
            <div style={styles.settingDesc}>Set your local timezone</div>
          </div>
          <select
            value={settings.timezone}
            onChange={(e) => handleSelect('timezone', e.target.value)}
            style={styles.select}
          >
            <option value="UTC">UTC</option>
            <option value="EST">EST</option>
            <option value="PST">PST</option>
            <option value="IST">IST</option>
          </select>
        </div>
      </div>

      {/* Data Management */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>💾 Data Management</h3>
        
        <div style={styles.actionGrid}>
          <button onClick={handleExportData} style={styles.actionBtn}>
            <span style={styles.btnIcon}>📥</span>
            <div>
              <div style={styles.btnLabel}>Export Data</div>
              <div style={styles.btnDesc}>Download your data as JSON</div>
            </div>
          </button>

          <label style={styles.actionBtn}>
            <span style={styles.btnIcon}>📤</span>
            <div>
              <div style={styles.btnLabel}>Import Data</div>
              <div style={styles.btnDesc}>Restore from backup file</div>
            </div>
            <input
              type="file"
              accept=".json"
              onChange={handleImportData}
              style={{ display: 'none' }}
            />
          </label>

          <button onClick={handleClearData} style={{...styles.actionBtn, ...styles.dangerBtn}}>
            <span style={styles.btnIcon}>🗑️</span>
            <div>
              <div style={styles.btnLabel}>Clear All Data</div>
              <div style={styles.btnDesc}>Remove all stored data</div>
            </div>
          </button>
        </div>
      </div>

      {/* About */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>ℹ️ About</h3>
        <div style={styles.aboutGrid}>
          <div style={styles.aboutItem}>
            <div style={styles.aboutLabel}>Version</div>
            <div style={styles.aboutValue}>1.0.0</div>
          </div>
          <div style={styles.aboutItem}>
            <div style={styles.aboutLabel}>Build</div>
            <div style={styles.aboutValue}>2024.02.12</div>
          </div>
          <div style={styles.aboutItem}>
            <div style={styles.aboutLabel}>React Version</div>
            <div style={styles.aboutValue}>19.2.4</div>
          </div>
          <div style={styles.aboutItem}>
            <div style={styles.aboutLabel}>User</div>
            <div style={styles.aboutValue}>{user?.username}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: '100%',
    maxWidth: '900px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '2rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#7f8c8d',
  },
  card: {
    background: 'white',
    borderRadius: '16px',
    padding: '1.75rem',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    marginBottom: '1.5rem',
  },
  cardTitle: {
    fontSize: '1.15rem',
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: '1.5rem',
  },
  settingItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 0',
    borderBottom: '1px solid #f0f0f0',
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: '0.25rem',
  },
  settingDesc: {
    fontSize: '0.85rem',
    color: '#7f8c8d',
  },
  toggle: {
    position: 'relative',
    display: 'inline-block',
    width: '52px',
    height: '28px',
  },
  checkbox: {
    opacity: 0,
    width: 0,
    height: 0,
  },
  slider: {
    position: 'absolute',
    cursor: 'pointer',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#ccc',
    transition: '0.4s',
    borderRadius: '28px',
  },
  select: {
    padding: '0.6rem 1rem',
    borderRadius: '8px',
    border: '2px solid #e0e7ff',
    fontSize: '0.9rem',
    cursor: 'pointer',
    outline: 'none',
  },
  actionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
  },
  actionBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1.25rem',
    background: 'linear-gradient(135deg, #f8f9ff 0%, #e0e7ff 100%)',
    border: '2px solid #e0e7ff',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textAlign: 'left',
  },
  dangerBtn: {
    background: 'linear-gradient(135deg, #fff0f0 0%, #ffe0e0 100%)',
    border: '2px solid #ffcccc',
  },
  btnIcon: {
    fontSize: '2rem',
  },
  btnLabel: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: '0.25rem',
  },
  btnDesc: {
    fontSize: '0.8rem',
    color: '#7f8c8d',
  },
  aboutGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
  },
  aboutItem: {
    textAlign: 'center',
    padding: '1rem',
    background: '#f8f9fa',
    borderRadius: '12px',
  },
  aboutLabel: {
    fontSize: '0.85rem',
    color: '#7f8c8d',
    marginBottom: '0.5rem',
  },
  aboutValue: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#667eea',
  },
};

export default Settings;
