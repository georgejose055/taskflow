const STAGE_CONFIG = {
  todo: { label: 'Todo', color: 'var(--color-warning)' },
  inprogress: { label: 'In Progress', color: 'var(--color-blue)' },
  done: { label: 'Done', color: 'var(--color-success)' },
};

export default function TaskCard({ task, onEdit, onDelete, onMove }) {
  const stage = STAGE_CONFIG[task.stage] || STAGE_CONFIG.todo;

  return (
    <article style={styles.card}>
      <div style={styles.top}>
        <h3 style={styles.title}>{task.title}</h3>
        <div style={styles.actions}>
          <button
            className="btn btn-ghost"
            style={{ minHeight: 36, padding: '0 var(--space-3)', fontSize: 'var(--text-xs)' }}
            onClick={() => onEdit(task)}
            aria-label={`Edit task: ${task.title}`}
          >
            Edit
          </button>
          <button
            className="btn btn-danger"
            style={{ minHeight: 36, padding: '0 var(--space-3)', fontSize: 'var(--text-xs)' }}
            onClick={() => onDelete(task._id)}
            aria-label={`Delete task: ${task.title}`}
          >
            Delete
          </button>
        </div>
      </div>

      {task.description && (
        <p style={styles.description}>{task.description}</p>
      )}

      <div style={styles.meta}>
        <span style={styles.stageBadge}>
          <span style={{ ...styles.dot, background: stage.color }} />
          {stage.label}
        </span>
        <select
          value={task.stage}
          onChange={(e) => onMove(task._id, e.target.value)}
          style={styles.stageSelect}
          aria-label="Change task stage"
        >
          <option value="todo">Todo</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
    </article>
  );
}

const styles = {
  card: {
    padding: 'var(--space-4)',
    borderRadius: 20,
    border: '1px solid var(--color-border)',
    background: 'var(--color-surface)',
    boxShadow: 'var(--shadow-sm)',
    display: 'grid',
    gap: 'var(--space-3)',
    transition: 'transform var(--transition), box-shadow var(--transition)',
  },
  top: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 'var(--space-3)',
  },
  title: {
    fontSize: 'var(--text-sm)',
    fontWeight: 700,
    lineHeight: 1.3,
    color: 'var(--color-text)',
  },
  description: {
    fontSize: 'var(--text-sm)',
    color: 'var(--color-text-muted)',
    lineHeight: 1.5,
  },
  actions: { display: 'flex', gap: 'var(--space-1)', flexShrink: 0 },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 'var(--space-2)',
    flexWrap: 'wrap',
  },
  stageBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'var(--space-2)',
    fontSize: 'var(--text-xs)',
    color: 'var(--color-text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    flexShrink: 0,
  },
  stageSelect: {
    height: 36,
    padding: '0 var(--space-3)',
    borderRadius: 'var(--radius-full)',
    border: '1px solid var(--color-border)',
    background: 'var(--color-surface-offset)',
    fontSize: 'var(--text-xs)',
    cursor: 'pointer',
  },
};