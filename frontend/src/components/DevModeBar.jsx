import { useDevMode } from '../store/DevModeContext';

const DevModeBar = () => {
  const { devMode, setDevMode } = useDevMode();

  return (
    <div className="dev-mode-bar">
      <span className={`dev-label ${devMode ? 'active' : ''}`}>
        {devMode ? '⚡ Dev Mode ON' : 'Dev Mode'}
      </span>
      <label className="toggle">
        <input
          type="checkbox"
          checked={devMode}
          onChange={(e) => setDevMode(e.target.checked)}
          aria-label="Toggle Dev Mode"
        />
        <span className="toggle-track" />
        <span className="toggle-thumb" />
      </label>
      {devMode && (
        <span style={{ fontSize: '0.72rem', color: 'var(--amber)', maxWidth: 140 }}>
          1 day → 1 min · 3 days → 3 min
        </span>
      )}
    </div>
  );
};

export default DevModeBar;
