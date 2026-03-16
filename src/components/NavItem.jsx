import { NavLink } from "react-router-dom";

export default function NavItem({ icon, label, isExpanded, to }) {
  return (
    <li className="nav-item">
      <NavLink to={to} className="nav-link">
      <div className="icon-wrapper">{icon}</div>
      <span className={`label ${isExpanded ? "show" : "hide"}`}>{label}</span>
      </NavLink>
    </li>
  );
}