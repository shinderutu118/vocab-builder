import { useReview } from '../hooks/useReview';
import { useDevMode } from '../store/DevModeContext';
import { Link } from 'react-router-dom';

const ReviewPage = () => {
  const { devMode } = useDevMode();
  const {
    currentWord,
    revealed,
    loading,
    submitting,
    sessionDone,
    reviewed,
    total,
    progress,
    reveal,
    submitAnswer,
    reload,
  } = useReview(devMode);

  if (loading) {
    return (
      <div className="main-content">
        <div className="loading-page"><div className="spinner" /></div>
      </div>
    );
  }

  if (sessionDone || total === 0) {
    return (
      <div className="main-content">
        <div className="page-header">
          <h1>Review</h1>
        </div>
        <div className="empty-state">
          <span className="empty-icon">{reviewed > 0 ? '🎉' : '✅'}</span>
          <h3>{reviewed > 0 ? 'Session complete!' : 'Nothing due right now'}</h3>
          <p style={{ marginBottom: '1.5rem' }}>
            {reviewed > 0
              ? `You reviewed ${reviewed} word${reviewed !== 1 ? 's' : ''}. Come back later for the next batch.`
              : devMode
              ? 'All words reviewed. Intervals are shortened in Dev Mode — check back in a minute or two.'
              : 'All words reviewed. Check back tomorrow for new cards.'}
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={reload}>
              Check Again
            </button>
            <Link to="/" className="btn btn-primary">Back to Library</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>Review</h1>
        <p>{total - reviewed} word{total - reviewed !== 1 ? 's' : ''} remaining in this session</p>
      </div>

      <div className="review-container">
        {/* Progress bar */}
        <div className="review-progress">
          <span>{reviewed} done</span>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <span>{total} total</span>
        </div>

        {/* Card */}
        <div className="review-card">
          <div>
            <p className="review-word">{currentWord.word}</p>
            {currentWord.phonetic && (
              <p className="review-phonetic">{currentWord.phonetic}</p>
            )}
            {currentWord.partOfSpeech && (
              <p style={{ fontSize: '0.8rem', color: 'var(--accent-light)', fontStyle: 'italic', marginTop: '0.25rem' }}>
                {currentWord.partOfSpeech}
              </p>
            )}
          </div>

          <div className="review-divider" />

          <div className="review-reveal-area">
            {!revealed ? (
              <button
                className="btn btn-secondary btn-lg"
                onClick={reveal}
                style={{ minWidth: 160 }}
              >
                Reveal Definition
              </button>
            ) : (
              <>
                <p className="review-definition">{currentWord.definition}</p>
                {currentWord.example && (
                  <blockquote className="review-example">
                    "{currentWord.example}"
                  </blockquote>
                )}
              </>
            )}
          </div>

          {revealed && (
            <div className="review-actions">
              <button
                className="btn btn-danger btn-lg"
                onClick={() => submitAnswer(false)}
                disabled={submitting}
              >
                {submitting ? <span className="spinner" /> : '✗ Needs Work'}
              </button>
              <button
                className="btn btn-success btn-lg"
                onClick={() => submitAnswer(true)}
                disabled={submitting}
              >
                {submitting ? <span className="spinner" /> : '✓ Got It'}
              </button>
            </div>
          )}
        </div>

        {devMode && (
          <p style={{ fontSize: '0.78rem', color: 'var(--amber)', textAlign: 'center' }}>
            ⚡ Dev Mode active — intervals: 1 min / 3 min
          </p>
        )}
      </div>
    </div>
  );
};

export default ReviewPage;
