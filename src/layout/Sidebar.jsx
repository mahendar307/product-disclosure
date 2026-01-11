import "./Layout.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li className="nav-item muted">Dashboard</li>
          <li className="nav-item active">Product Disclosures</li>
          <li className="nav-item muted">Personas</li>
          <li className="nav-item muted">Settings</li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
