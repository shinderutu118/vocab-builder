import { NavLink } from 'react-router-dom';
import { useDevMode } from '../store/DevModeContext';

const Navbar = ({ dueCount }) => {
  const { devMode, setDevMode } = useDevMode();

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        <span className="brand-dot" />
        VocabFlow
      </NavLink>

      <div className="navbar-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          <span className="nav-text">📚</span>
          <span className="nav-text">Library</span>
        </NavLink>

        <NavLink
          to="/review"
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          <span className="nav-text">🔁</span>
          <span className="nav-text">Review</span>
          {dueCount > 0 && (
            <span className="review-badge">{dueCount > 99 ? '99+' : dueCount}</span>
          )}
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
