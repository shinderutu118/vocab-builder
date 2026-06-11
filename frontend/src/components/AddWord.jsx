import { useState } from 'react';

const AddWord = ({ onAdd }) => {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    const success = await onAdd(trimmed);
    if (success) setValue('');
    setLoading(false);
  };

  return (
    <div className="card add-section">
      <p className="section-title">Add a word</p>
      <form onSubmit={handleSubmit} className="input-group">
        <input
          className="input"
          type="text"
          placeholder="Type a word (e.g. ephemeral)"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={loading}
          autoComplete="off"
          spellCheck={false}
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading || !value.trim()}
        >
          {loading ? <span className="spinner" /> : null}
          {loading ? 'Looking up…' : 'Add Word'}
        </button>
      </form>
    </div>
  );
};

export default AddWord;
