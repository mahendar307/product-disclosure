import "./Layout.css";

function Header() {
  return (
    <header className="app-header">
      <div className="header-left">
        <span className="logo">HEDAMO</span>
      </div>

      <div className="header-right">
        <span className="icon">🌐</span>
        <span className="icon">🔔</span>
        <div className="profile">
          <span className="avatar">U</span>
          <span className="name">User Profile</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
