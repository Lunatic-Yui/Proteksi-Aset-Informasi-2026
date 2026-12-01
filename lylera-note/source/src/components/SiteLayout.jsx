import React from "react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const navigation = [
  ["/journey", "journey"],
  ["/book", "books"],
  ["/note", "notes"],
  ["/paper", "papers"],
  ["/ideas", "ideas"],
  ["/character", "characters"],
  ["/profile", "profile"],
];

export default function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    const titles = {
      "/": "a little archive",
      "/journey": "journey",
      "/book": "books",
      "/note": "notes",
      "/paper": "papers",
      "/ideas": "ideas",
      "/character": "characters",
      "/profile": "profile",
      "/confess": "confess",
    };
    document.title = `${titles[location.pathname] || "not found"} — lylera's note`;
  }, [location.pathname]);

  return (
    <div className="page-shell">
      <header className="site-header">
        <Link className="wordmark" to="/" aria-label="Lylera's Note home">
          <span className="wordmark-icon" aria-hidden="true">l.</span>
          <span>lylera's note</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span />
          <span />
        </button>
        <nav className={`primary-nav${menuOpen ? " is-open" : ""}`} id="primary-nav" aria-label="Main navigation">
          {navigation.map(([to, label]) => (
            <NavLink key={to} to={to}>{label}</NavLink>
          ))}
        </nav>
        <Link className="header-cta" to="/confess">leave a little note <span aria-hidden="true">↗</span></Link>
      </header>

      <main id="main-content" tabIndex="-1">
        <Outlet />
      </main>

      <footer className="site-footer">
        <Link className="footer-mark" to="/" aria-label="Back to home">l.</Link>
        <p>made of little things, kept with care</p>
        <span>© {new Date().getFullYear()} lylera</span>
      </footer>
    </div>
  );
}
