import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import TodoPage from "./pages/TodoPage";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import LoginPage from "./componets/Login";
import ThemeToggle from "./componets/ThemeToggle";
import Counter from "./componets/Counter";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ToastProvider } from "./components/Toast";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

/* ---------------- SIDEBAR ---------------- */
const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuItems = [
    { path: "/", label: "Dashboard", icon: "📊" },
    { path: "/todos", label: "Todos", icon: "✅" },
    { path: "/counter", label: "Counter", icon: "🔢" },
    { path: "/about", label: "About", icon: "ℹ️" },
    { path: "/profile", label: "Profile", icon: "👤" },
    { path: "/settings", label: "Settings", icon: "⚙️" }
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}
      
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-logo">✨ TaskFlow</h2>
          <button className="sidebar-close" onClick={toggleSidebar}>✕</button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-link ${location.pathname === item.path ? "active" : ""}`}
              onClick={toggleSidebar}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-logout" onClick={handleLogout}>
            <span className="sidebar-icon">🚪</span>
            <span className="sidebar-label">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

/* ---------------- HEADER ---------------- */
const Header = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to todos page with search
      navigate('/todos');
      // You can pass search query via state or URL params
    }
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path === '/todos') return 'Todos';
    if (path === '/counter') return 'Counter';
    if (path === '/about') return 'About';
    if (path === '/profile') return 'Profile';
    if (path === '/settings') return 'Settings';
    return 'React App';
  };

  return (
    <header className="app-header">
      <button className="menu-toggle" onClick={toggleSidebar}>
        <span></span>
        <span></span>
        <span></span>
      </button>

      <h1 className="page-title-header">{getPageTitle()}</h1>

      <div className="header-search">
        <form onSubmit={handleSearch}>
          <input 
            type="search" 
            placeholder="Search todos... (Press / to focus)" 
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </div>

      <div className="header-actions">
        <button className="header-icon-btn" title="Notifications">
          🔔
          <span className="notification-badge">3</span>
        </button>

        <div className="profile-dropdown">
          <button 
            className="profile-button"
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className="profile-avatar">
              {user?.profileImage ? (
                <img src={user.profileImage} alt="Profile" style={{width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover'}} />
              ) : (
                user?.username?.charAt(0).toUpperCase()
              )}
            </div>
            <span className="profile-name">{user?.username}</span>
            <span className="profile-arrow">▼</span>
          </button>

          {showProfile && (
            <div className="profile-menu">
              <div className="profile-menu-header">
                <div className="profile-avatar-large">
                  {user?.profileImage ? (
                    <img src={user.profileImage} alt="Profile" style={{width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover'}} />
                  ) : (
                    user?.username?.charAt(0).toUpperCase()
                  )}
                </div>
                <div>
                  <div className="profile-menu-name">{user?.username}</div>
                  <div className="profile-menu-email">{user?.email || 'user@example.com'}</div>
                </div>
              </div>
              <div className="profile-menu-divider"></div>
              <button 
                className="profile-menu-item"
                onClick={() => {
                  navigate("/profile");
                  setShowProfile(false);
                }}
              >
                👤 My Profile
              </button>
              <button 
                className="profile-menu-item"
                onClick={() => {
                  navigate("/settings");
                  setShowProfile(false);
                }}
              >
                ⚙️ Settings
              </button>
              <div className="profile-menu-divider"></div>
              <button className="profile-menu-item logout" onClick={() => {
                logout();
                navigate("/login");
                setShowProfile(false);
              }}>🚪 Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

/* ---------------- MAIN APP CONTENT ---------------- */
function AppContent() {
  const [theme, setTheme] = useState("light");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Show login page without layout
  if (!user) {
    return (
      <div className={`app-container ${theme}`}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<LoginPage />} />
        </Routes>
      </div>
    );
  }

  return (
    <div className={`app-container ${theme}`}>
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      
      <div className="main-layout">
        <Header toggleSidebar={toggleSidebar} />
        
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/todos"
              element={
                <ProtectedRoute>
                  <TodoPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/about"
              element={
                <ProtectedRoute>
                  <About />
                </ProtectedRoute>
              }
            />
            <Route
              path="/counter"
              element={
                <ProtectedRoute>
                  <Counter />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>

      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
}

/* ---------------- ROOT APP ---------------- */
function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <AppContent />
        </Router>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;