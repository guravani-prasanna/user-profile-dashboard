import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProfileEdit from './pages/ProfileEdit';
import './index.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('isAuthenticated') === 'true'
  );

  const login = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
  };

  return (
    <Router>
      <a href="#main-content" data-testid="skip-to-main" className="skip-link">Skip to main content</a>
      {isAuthenticated && (
        <nav data-testid="main-navigation" className="main-nav">
          <ul>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/profile/edit">Edit Profile</Link></li>
            <li>
              <button data-testid="logout-button" onClick={logout}>Logout</button>
            </li>
          </ul>
        </nav>
      )}
      <main id="main-content" className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route
            path="/login"
            element={!isAuthenticated ? <Login onLogin={login} /> : <Navigate to="/dashboard" replace />}
          />
          <Route
            path="/dashboard"
            element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/profile/edit"
            element={isAuthenticated ? <ProfileEdit /> : <Navigate to="/login" replace />}
          />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
