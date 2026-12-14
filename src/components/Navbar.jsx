import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menus = [
    { name: "Dashboard", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "Manage", path: "/manage" },
    { name: "About", path: "/about" },
  ];

  const getLinkClass = ({ isActive }) =>
    `nav-link ${isActive ? "nav-link-active" : ""}`;

  const themeButton = (
    <button
      type="button"
      onClick={onToggleTheme}
      className="theme-toggle"
      aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
      title={theme === "dark" ? "Mode terang" : "Mode gelap"}
    >
      <span aria-hidden="true">{theme === "dark" ? "☀️" : "🌙"}</span>
      <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
    </button>
  );

  return (
    <header className="app-navbar">
      <nav className="navbar-inner mx-auto max-w-7xl px-6">
        <div className="navbar-row">
          <NavLink to="/" onClick={() => setMenuOpen(false)} className="brand">
            <span className="brand-mark">D</span>
            <span>Digi<span className="brand-accent">Library</span></span>
          </NavLink>

          <div className="hidden items-center gap-2 md:flex">
            {menus.map((menu) => (
              <NavLink key={menu.path} to={menu.path} end={menu.path === "/"} className={getLinkClass}>
                {menu.name}
              </NavLink>
            ))}
            {themeButton}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            {themeButton}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={menuOpen}
              className="mobile-menu-button"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-menu md:hidden">
            {menus.map((menu) => (
              <NavLink
                key={menu.path}
                to={menu.path}
                end={menu.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={getLinkClass}
              >
                {menu.name}
              </NavLink>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
