function Navbar({ navItems, activePage, onSelectPage }) {
  return (
    <header className="top-nav">
      <button
        type="button"
        className="top-nav__brand"
        onClick={() => onSelectPage('home')}
      >
        React Assignment
      </button>

      <nav className="top-nav__links" aria-label="Assignment navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-pill ${activePage === item.id ? 'nav-pill--active' : ''}`}
            onClick={() => onSelectPage(item.id)}
          >
            {item.shortLabel}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
