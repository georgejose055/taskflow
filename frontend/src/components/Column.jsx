import TaskCard from './TaskCard.jsx';
import SkeletonCard from './SkeletonCard.jsx';

const STAGE_CONFIG = {
  todo: {
    label: 'Todo',
    color: 'var(--color-warning)',
    highlight: 'var(--color-warning-highlight)',
    caption: 'Ideas and next actions waiting to start.',
  },
  inprogress: {
    label: 'In Progress',
    color: 'var(--color-blue)',
    highlight: 'var(--color-blue-highlight)',
    caption: 'Tasks actively being worked on right now.',
  },
  done: {
    label: 'Done',
    color: 'var(--color-success)',
    highlight: 'var(--color-success-highlight)',
    caption: 'Finished work ready for review or handoff.',
  },
};

const EmptyState = ({ stage }) => (
  <div style={emptyStyles.wrap}>
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--color-text-faint)' }}>
      <rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 12h8M8 8h4"/>
    </svg>
    <strong style={{ display: 'block', marginBottom: 4, color: 'var(--color-text)' }}>
      No {STAGE_CONFIG[stage].label.toLowerCase()} tasks
    </strong>
    <p style={{ fontSize: 'var(--text-xs)', maxWidth: '28ch' }}>
      Add a new task or move one here from another stage.
    </p>
  </div>
);

export default function Column({ stage, tasks, loading, onEdit, onDelete, onMove }) {
  const config = STAGE_CONFIG[stage];

  return (
    <section style={styles.column}>
      <div style={styles.header}>
        <div style={styles.titleRow}>
          <span style={{ ...styles.dot, background: config.color }} />
          <h2 style={styles.title}>{config.label}</h2>
        </div>
        <span style={{ ...styles.count, background: config.highlight, color: 'var(--color-text)' }}>
          {loading ? '…' : tasks.length}
        </span>
      </div>
      <p style={styles.caption}>{config.caption}</p>

      <div style={styles.list}>
        {loading ? (
          <>
            <SkeletonCard />
            {stage === 'todo' && <SkeletonCard />}
          </>
        ) : tasks.length === 0 ? (
          <EmptyState stage={stage} />
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onMove={onMove}
            />
          ))
        )}
      </div>
    </section>
  );
}

const styles = {
  column: {
    borderRadius: 22,
    padding: 'var(--space-4)',
    border: '1px solid var(--color-border)',
    background: 'var(--color-surface)',
    boxShadow: 'var(--shadow-sm)',
    display: 'grid',
    gridTemplateRows: 'auto auto 1fr',
    gap: 'var(--space-4)',
    minHeight: 380,
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  titleRow: { display: 'flex', alignItems: 'center', gap: 'var(--space-2)' },
  dot: { width: 10, height: 10, borderRadius: '50%', flexShrink: 0 },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: 'var(--text-base)',
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  count: {
    minWidth: 32,
    height: 32,
    padding: '0 var(--space-2)',
    borderRadius: 'var(--radius-full)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 'var(--text-sm)',
    fontWeight: 700,
  },
  caption: { fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' },
  list: { display: 'grid', gap: 'var(--space-3)', alignContent: 'start' },
};

const emptyStyles = {
  wrap: {
    display: 'grid',
    placeItems: 'center',
    textAlign: 'center',
    padding: 'var(--space-8) var(--space-4)',
    borderRadius: 18,
    border: '1px dashed var(--color-border)',
    background: 'color-mix(in oklab, var(--color-surface-offset) 50%, transparent)',
    color: 'var(--color-text-muted)',
    gap: 'var(--space-2)',
    fontSize: 'var(--text-sm)',
  },
};