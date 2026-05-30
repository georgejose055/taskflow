import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { fetchTasks, createTask, updateTask, deleteTask } from '../services/api.js';
import Column from '../components/Column.jsx';
import TaskModal from '../components/TaskModal.jsx';

const STAGES = ['todo', 'inprogress', 'done'];

export default function BoardPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const openCreate = () => { setEditTask(null); setModalOpen(true); };
  const openEdit = (task) => { setEditTask(task); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditTask(null); };

  const handleSave = async (formData) => {
    setSaving(true);
    try {
      if (editTask) {
        const { data } = await updateTask(editTask._id, formData);
        setTasks(prev => prev.map(t => t._id === data._id ? data : t));
      } else {
        const { data } = await createTask(formData);
        setTasks(prev => [data, ...prev]);
      }
      closeModal();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save task');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await deleteTask(id);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch {
      alert('Failed to delete task');
    }
  };

  const handleMove = async (id, newStage) => {
    const task = tasks.find(t => t._id === id);
    if (!task || task.stage === newStage) return;
    // Optimistic update
    setTasks(prev => prev.map(t => t._id === id ? { ...t, stage: newStage } : t));
    try {
      await updateTask(id, { stage: newStage });
    } catch {
      // Revert on failure
      setTasks(prev => prev.map(t => t._id === id ? { ...t, stage: task.stage } : t));
      alert('Failed to move task');
    }
  };

  const totalDone = tasks.filter(t => t.stage === 'done').length;
  const rate = tasks.length ? Math.round((totalDone / tasks.length) * 100) : 0;

  return (
    <div style={styles.page}>
      {/* Hero banner */}
      <section style={styles.hero}>
        <div style={styles.heroCopy}>
          <span className="eyebrow">Your workspace</span>
          <h1 style={styles.heroTitle}>
            Welcome, {user?.name?.split(' ')[0]}.
          </h1>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '50ch' }}>
            Manage tasks across three stages. Create, edit, move, and delete from the board below.
          </p>
          <div style={styles.heroActions}>
            <button className="btn btn-primary" onClick={openCreate}>
              + New task
            </button>
            <button className="btn btn-outline" onClick={loadTasks} disabled={loading}>
              {loading ? 'Refreshing…' : 'Refresh'}
            </button>
          </div>
        </div>
        <div style={styles.metrics}>
          {[
            { label: 'Total', value: tasks.length },
            { label: 'Done', value: totalDone },
            { label: 'In Progress', value: tasks.filter(t => t.stage === 'inprogress').length },
            { label: 'Complete', value: `${rate}%` },
          ].map(m => (
            <div key={m.label} style={styles.metric}>
              <span style={styles.metricLabel}>{m.label}</span>
              <strong style={styles.metricValue}>{m.value}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* Error banner */}
      {error && (
        <div style={styles.errorBanner} role="alert">
          ⚠ {error}
          <button className="btn btn-ghost" style={{ marginLeft: 'auto', minHeight: 32 }} onClick={loadTasks}>
            Retry
          </button>
        </div>
      )}

      {/* Kanban board */}
      <section>
        <div style={styles.boardHead}>
          <h2 style={styles.boardTitle}>Task board</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
            {tasks.length} task{tasks.length !== 1 ? 's' : ''} across three stages
          </p>
        </div>
        <div style={styles.columns}>
          {STAGES.map(stage => (
            <Column
              key={stage}
              stage={stage}
              tasks={tasks.filter(t => t.stage === stage)}
              loading={loading}
              onEdit={openEdit}
              onDelete={handleDelete}
              onMove={handleMove}
            />
          ))}
        </div>
      </section>

      {/* Task modal */}
      <TaskModal
        isOpen={modalOpen}
        onClose={closeModal}
        onSave={handleSave}
        editTask={editTask}
        saving={saving}
      />
    </div>
  );
}

const styles = {
  page: {
    maxWidth: 1260,
    margin: '0 auto',
    padding: 'var(--space-6) var(--space-4) var(--space-16)',
    display: 'grid',
    gap: 'var(--space-8)',
  },
  hero: {
    borderRadius: 28,
    padding: 'clamp(var(--space-6), 4vw, var(--space-10))',
    display: 'grid',
    gridTemplateColumns: '1fr auto',
    gap: 'var(--space-8)',
    alignItems: 'end',
    background: 'linear-gradient(135deg, color-mix(in oklab, var(--color-primary) 10%, var(--color-surface)), color-mix(in oklab, var(--color-surface-offset) 85%, transparent))',
    border: '1px solid var(--color-border)',
    boxShadow: 'var(--shadow-md)',
  },
  heroCopy: { display: 'grid', gap: 'var(--space-3)' },
  heroTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'var(--text-xl)',
    letterSpacing: '-0.04em',
    lineHeight: 1.05,
  },
  heroActions: { display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', marginTop: 'var(--space-2)' },
  metrics: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: 'var(--space-3)',
    minWidth: 220,
  },
  metric: {
    padding: 'var(--space-4)',
    borderRadius: 'var(--radius-xl)',
    background: 'color-mix(in oklab, var(--color-surface-2) 88%, transparent)',
    border: '1px solid var(--color-border)',
  },
  metricLabel: {
    display: 'block',
    fontSize: 'var(--text-xs)',
    color: 'var(--color-text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.07em',
    marginBottom: 6,
  },
  metricValue: {
    fontFamily: 'var(--font-display)',
    fontSize: 'var(--text-xl)',
    letterSpacing: '-0.04em',
    lineHeight: 1,
  },
  errorBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-4)',
    padding: 'var(--space-4)',
    borderRadius: 'var(--radius-lg)',
    background: 'var(--color-error-highlight)',
    border: '1px solid color-mix(in oklab, var(--color-error) 20%, transparent)',
    color: 'var(--color-error)',
    fontSize: 'var(--text-sm)',
  },
  boardHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 'var(--space-5)',
    flexWrap: 'wrap',
    gap: 'var(--space-3)',
  },
  boardTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'var(--text-lg)',
    letterSpacing: '-0.03em',
  },
  columns: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: 'var(--space-4)',
    alignItems: 'start',
  },
};