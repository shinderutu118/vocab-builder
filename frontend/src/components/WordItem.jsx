const getDueBadge = (word) => {
  const now = new Date();
  const reviewDate = new Date(word.nextReviewAt);
  const isDue = reviewDate <= now;
  const isNew = word.totalReviews === 0;

  if (isNew) return { label: 'New', cls: 'new' };
  if (isDue) return { label: 'Due now', cls: 'due' };

  const diffMs = reviewDate - now;
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return { label: `In ${diffDays}d`, cls: 'upcoming' };
};

const WordItem = ({ word, onDelete }) => {
  const badge = getDueBadge(word);

  return (
    <div className="word-item">
      <div className="word-item-main">
        <div className="word-item-header">
          <span className="word-text">{word.word}</span>
          {word.partOfSpeech && <span className="word-pos">{word.partOfSpeech}</span>}
          {word.phonetic && <span className="word-phonetic">{word.phonetic}</span>}
        </div>
        <p className="word-definition">{word.definition}</p>
        {word.example && <p className="word-example">"{word.example}"</p>}
        <div className="word-meta">
          <span className={`due-badge ${badge.cls}`}>{badge.label}</span>
          {word.totalReviews > 0 && (
            <span className="review-count">
              {word.correctCount}/{word.totalReviews} correct
            </span>
          )}
        </div>
      </div>
      <button
        className="btn btn-ghost"
        onClick={() => onDelete(word._id)}
        aria-label={`Remove ${word.word}`}
        title="Remove word"
      >
        ✕
      </button>
    </div>
  );
};

export default WordItem;
