export default function SkeletonCard() {
  return (
    <div style={styles.card}>
      <div className="skeleton" style={{ height: 16, width: '60%', marginBottom: 10 }} />
      <div className="skeleton" style={{ height: 12, width: '90%', marginBottom: 6 }} />
      <div className="skeleton" style={{ height: 12, width: '75%', marginBottom: 16 }} />
      <div style={{ display: 'flex', gap: 8 }}>
        <div className="skeleton" style={{ height: 32, width: 64, borderRadius: 999 }} />
        <div className="skeleton" style={{ height: 32, width: 64, borderRadius: 999 }} />
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: 'var(--space-4)',
    borderRadius: 20,
    border: '1px solid var(--color-border)',
    background: 'var(--color-surface)',
  },
};