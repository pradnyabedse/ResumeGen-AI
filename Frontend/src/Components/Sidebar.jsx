import { NavLink } from "react-router-dom";
import "./Sidebar.css"
const Sidebar = ({ onLogout }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-logo">R</span>
        <span>ResumeGen AI</span>
      </div>

      <p className="sidebar-heading">MENU</p>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className="nav-item">
          <span>⌂</span> Dashboard
        </NavLink>

        <NavLink to="/interview/new" className="nav-item">
          <span>✦</span> Generate Report
        </NavLink>

        <NavLink to="/interview/reports" className="nav-item">
          <span>▤</span> My Reports
        </NavLink>

        {/* New Interview Practice link */}
        <NavLink to="/interview-practice" className="nav-item">
          <span>◉</span> Interview Practice
        </NavLink>

    <NavLink to="/practice-history" className="nav-item">
  <span >📊</span>Practice History

</NavLink>
        <NavLink to="/profile" className="nav-item">
          <span>♙</span> My Profile
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <button className="logout-button" onClick={onLogout}>
          ↪ Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
