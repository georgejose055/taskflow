import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  const toggleTheme = () => {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    try { localStorage.setItem('tf-theme', next); } catch {}
  };

  return (
    <header style={styles.header}>
      <div style={styles.inner}>
        <Link to="/" style={styles.brand}>
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-label="TaskFlow logo">
            <rect width="32" height="32" rx="8" fill="var(--color-primary)"/>
            <path d="M8 11h10M8 16h7M8 21h10" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            <path d="M20 17l2.5 2.5L27 14" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={styles.brandName}>TaskFlow</span>
        </Link>

        <div style={styles.right}>
          <button
            data-theme-toggle
            onClick={toggleTheme}
            style={styles.icon}
            aria-label="Toggle theme"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          </button>

          {user ? (
            <div style={styles.userRow}>
              <span style={styles.userName}>{user.name}</span>
              <button className="btn btn-ghost" style={{ minHeight: 38 }} onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <div style={styles.userRow}>
              <Link to="/login"><button className="btn btn-ghost" style={{ minHeight: 38 }}>Login</button></Link>
              <Link to="/register"><button className="btn btn-primary" style={{ minHeight: 38 }}>Register</button></Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 40,
    borderBottom: '1px solid var(--color-border)',
    background: 'color-mix(in oklab, var(--color-bg) 85%, transparent)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
  },
  inner: {
    maxWidth: 1260,
    margin: '0 auto',
    padding: '0 var(--space-4)',
    height: 64,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 'var(--space-4)',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-2)',
    textDecoration: 'none',
    color: 'var(--color-text)',
  },
  brandName: {
    fontFamily: 'var(--font-display)',
    fontSize: 'var(--text-base)',
    fontWeight: 700,
    letterSpacing: '-0.03em',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-3)',
  },
  icon: {
    width: 38,
    height: 38,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--radius-full)',
    border: '1px solid var(--color-border)',
    background: 'transparent',
    color: 'var(--color-text-muted)',
    cursor: 'pointer',
  },
  userRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-3)',
  },
  userName: {
    fontSize: 'var(--text-sm)',
    color: 'var(--color-text-muted)',
    fontWeight: 500,
  },
};