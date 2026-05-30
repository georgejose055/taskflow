import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { registerUser } from '../services/api.js';

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.name.trim() || form.name.trim().length < 2)
      return 'Please enter your full name (at least 2 characters).';
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      return 'Please enter a valid email address.';
    if (form.password.length < 6)
      return 'Password must be at least 6 characters.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) { setError(validationError); return; }
    setError('');
    setLoading(true);
    try {
      const { data } = await registerUser(form);
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.page}>
      <div style={styles.card}>
        <div style={styles.head}>
          <span className="eyebrow">Get started</span>
          <h1 style={styles.title}>Create your account</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', marginTop: 6 }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
              Login here
            </Link>
          </p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form} noValidate>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="George Jose"
              autoComplete="name"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              autoComplete="new-password"
              required
            />
          </div>
          <div className="form-error" aria-live="polite">{error}</div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>
      </div>
    </main>
  );
}

const styles = {
  page: {
    minHeight: 'calc(100vh - 64px)',
    display: 'grid',
    placeItems: 'center',
    padding: 'var(--space-8) var(--space-4)',
  },
  card: {
    width: 'min(100%, 440px)',
    padding: 'clamp(var(--space-6), 4vw, var(--space-10))',
    borderRadius: 28,
    background: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
    boxShadow: 'var(--shadow-lg)',
  },
  head: { marginBottom: 'var(--space-6)' },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: 'var(--text-xl)',
    letterSpacing: '-0.04em',
    marginTop: 'var(--space-2)',
  },
  form: { display: 'grid', gap: 'var(--space-4)' },
};