import { useState, useEffect, useRef } from 'react';

export default function TaskModal({ isOpen, onClose, onSave, editTask, saving }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [stage, setStage] = useState('todo');
  const [error, setError] = useState('');
  const titleRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTitle(editTask?.title || '');
      setDescription(editTask?.description || '');
      setStage(editTask?.stage || 'todo');
      setError('');
      setTimeout(() => titleRef.current?.focus(), 30);
    }
  }, [isOpen, editTask]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) { setError('Task title is required.'); return; }
    if (title.trim().length < 3) { setError('Title must be at least 3 characters.'); return; }
    onSave({ title: title.trim(), description: description.trim(), stage });
  };

  if (!isOpen) return null;

  return (
    <div style={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()} aria-modal="true" role="dialog">
      <div style={styles.card}>
        <div style={styles.head}>
          <div>
            <h2 style={styles.heading}>{editTask ? 'Edit task' : 'New task'}</h2>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
              {editTask ? 'Update the task details below.' : 'Fill in the details for your new task.'}
            </p>
          </div>
          <button className="btn btn-ghost btn-icon" onClick={onClose} aria-label="Close modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form} noValidate>
          <div className="field">
            <label htmlFor="task-title">Title <span style={{ color: 'var(--color-error)' }}>*</span></label>
            <input
              ref={titleRef}
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Write project README"
              maxLength={120}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="task-desc">Description</label>
            <textarea
              id="task-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add notes, context, or acceptance criteria…"
              maxLength={1000}
            />
          </div>

          <div className="field">
            <label htmlFor="task-stage">Stage</label>
            <select id="task-stage" value={stage} onChange={(e) => setStage(e.target.value)}>
              <option value="todo">Todo</option>
              <option value="inprogress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          <div className="form-error" aria-live="polite">{error}</div>

          <div style={styles.footer}>
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : editTask ? 'Update task' : 'Create task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'color-mix(in oklab, var(--color-text) 30%, transparent)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 'var(--space-4)',
    zIndex: 50,
    animation: 'fadeIn 180ms ease',
  },
  card: {
    width: 'min(100%, 580px)',
    borderRadius: 28,
    padding: 'var(--space-6)',
    background: 'var(--color-surface-2)',
    boxShadow: 'var(--shadow-lg)',
    border: '1px solid var(--color-border)',
    animation: 'fadeUp 220ms ease',
  },
  head: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 'var(--space-4)',
    marginBottom: 'var(--space-5)',
  },
  heading: {
    fontFamily: 'var(--font-display)',
    fontSize: 'var(--text-lg)',
    letterSpacing: '-0.03em',
    marginBottom: 4,
  },
  form: { display: 'grid', gap: 'var(--space-4)' },
  footer: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 'var(--space-3)',
    paddingTop: 'var(--space-2)',
  },
};