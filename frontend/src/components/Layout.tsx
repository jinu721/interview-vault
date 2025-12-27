import React, { ReactNode } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-primary">
      <nav className="bg-secondary border-b border-border">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link to="/" className="text-xl font-bold text-primary">
                Interview Vault
              </Link>
              {user && (
                <div className="flex gap-4">
                  <Link
                    to="/"
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      isActive('/') ? 'bg-primary text-white' : 'text-secondary hover:text-primary'
                    }`}
                  >
                    Questions
                  </Link>
                  <Link
                    to="/interview-mode"
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      isActive('/interview-mode') ? 'bg-primary text-white' : 'text-secondary hover:text-primary'
                    }`}
                  >
                    Interview Mode
                  </Link>
                </div>
              )}
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-md text-secondary hover:text-primary"
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? '🌙' : '☀️'}
              </button>
              {user && (
                <div className="flex items-center gap-4">
                  <span className="text-sm text-secondary">{user.email}</span>
                  <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
      <main className="container py-8">{children}</main>
    </div>
  );
};

export default Layout;