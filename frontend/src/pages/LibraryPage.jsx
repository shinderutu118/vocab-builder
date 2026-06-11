import { useWords } from '../hooks/useWords';
import AddWord from '../components/AddWord';
import WordItem from '../components/WordItem';
import { Link } from 'react-router-dom';

const LibraryPage = () => {
  const { words, stats, loading, addWord, deleteWord } = useWords();

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>Your Library</h1>
        <p>Add words, track definitions, and stay on top of reviews.</p>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total Words</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: 'var(--amber)' }}>{stats.dueNow}</span>
          <span className="stat-label">Due for Review</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: 'var(--green)' }}>{stats.mastered}</span>
          <span className="stat-label">Not Due</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: 'var(--accent-light)' }}>{stats.neverReviewed}</span>
          <span className="stat-label">Never Reviewed</span>
        </div>
      </div>

      {/* Add Word */}
      <AddWord onAdd={addWord} />

      {/* Due CTA */}
      {stats.dueNow > 0 && (
        <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div>
            <p style={{ fontWeight: 600, color: 'var(--amber)', marginBottom: '0.15rem' }}>
              🔁 {stats.dueNow} word{stats.dueNow !== 1 ? 's' : ''} ready for review
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Keep your streak going — review now.
            </p>
          </div>
          <Link to="/review" className="btn btn-primary">
            Start Review
          </Link>
        </div>
      )}

      {/* Word List */}
      <p className="section-title">
        {words.length > 0 ? `${words.length} word${words.length !== 1 ? 's' : ''}` : 'Words'}
      </p>

      {loading ? (
        <div className="loading-page"><div className="spinner" /></div>
      ) : words.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📖</span>
          <h3>No words yet</h3>
          <p>Add your first word above and it will be saved here with its definition.</p>
        </div>
      ) : (
        <div className="word-list">
          {words.map((word) => (
            <WordItem key={word._id} word={word} onDelete={deleteWord} />
          ))}
        </div>
      )}
    </div>
  );
};

export default LibraryPage;
