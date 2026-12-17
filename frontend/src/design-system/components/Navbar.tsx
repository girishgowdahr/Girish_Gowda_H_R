import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Shield, Download, Code2, Menu, X, Sun, Moon } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/education', label: 'Education' },
  { to: '/experience', label: 'Experience' },
];

const HAS_BACKEND_API = Boolean((import.meta.env.VITE_API_BASE_URL || '').trim());

type ThemeMode = 'dark' | 'light';

const getInitialTheme = (): ThemeMode => {
  try {
    const saved = window.localStorage.getItem('portfolio_theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access failures
  }
  return 'dark';
};

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('portfolio_theme', theme);
    } catch {
      // Ignore storage write failures
    }
  }, [theme]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <header style={headerStyles}>
      <div className="portfolio-nav-inner">
        {/* Brand / Name Logo */}
        <NavLink to="/" style={logoLinkStyles} aria-label="Girish Home">
          <span style={logoBadgeStyles}>
            <Code2 size={16} color="var(--accent-lavender)" />
          </span>
          <div style={logoTextColStyles}>
            <span style={logoTextStyles}>GIRISH GOWDA H R</span>
            <span className="portfolio-nav-brand-subtext" style={logoSubTextStyles}>
              RVCE MCA &apos;27
            </span>
          </div>
          <span style={statusDotStyles} title="Available for Software Engineering Opportunities" />
        </NavLink>

        {/* Desktop Navigation Links */}
        <nav aria-label="Main Navigation" className="portfolio-nav-desktop">
          <ul style={navListStyles}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} style={({ isActive }) => navLinkStyles(isActive)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Action Buttons, Theme Switcher & Mobile Menu Toggle */}
        <div style={rightActionsStyles}>
          <button
            type="button"
            onClick={toggleTheme}
            style={themeButtonStyles}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a
            href={`${(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}/resume/Girish_Gowda_H_R_Resume.pdf`}
            download="Girish_Gowda_H_R_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={resumeButtonStyles}
            aria-label="Download Girish Gowda H R resume PDF"
            title="Download or view official PDF resume"
          >
            <Download size={14} />
            <span>Resume</span>
          </a>

          {HAS_BACKEND_API && (
            <NavLink
              to="/dashboard"
              style={({ isActive }) => systemBadgeStyles(isActive)}
              title="Access Private Dashboard & Secure Enclave"
              aria-label="Access Private Dashboard Enclave"
            >
              <Shield size={13} color="var(--accent-lavender)" />
              <span className="portfolio-nav-enclave-label">ENCLAVE</span>
            </NavLink>
          )}

          <button
            type="button"
            className="portfolio-nav-mobile-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="portfolio-nav-drawer"
        >
          <ul className="portfolio-nav-drawer-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  style={({ isActive }) => ({
                    ...navLinkStyles(isActive),
                    display: 'block',
                    width: '100%',
                    padding: '0.65rem 0.9rem',
                  })}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

const headerStyles: React.CSSProperties = {
  position: 'sticky',
  top: 0,
  zIndex: 100,
  backgroundColor: 'var(--bg-header)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  borderBottom: '1px solid var(--border-subtle)',
  transition: 'background-color var(--transition-normal)',
};

const logoLinkStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.65rem',
  textDecoration: 'none',
  minWidth: 0,
};

const logoBadgeStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '32px',
  height: '32px',
  flexShrink: 0,
  borderRadius: 'var(--radius-sm)',
  background: 'var(--accent-lavender-dim)',
  border: '1px solid var(--border-subtle)',
};

const logoTextColStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  lineHeight: 1.15,
};

const logoTextStyles: React.CSSProperties = {
  fontSize: '0.95rem',
  fontWeight: 700,
  letterSpacing: '0.04em',
  color: 'var(--text-primary)',
  whiteSpace: 'nowrap',
};

const logoSubTextStyles: React.CSSProperties = {
  fontSize: '0.72rem',
  fontWeight: 500,
  letterSpacing: '0.06em',
  color: 'var(--text-secondary)',
};

const statusDotStyles: React.CSSProperties = {
  width: '7px',
  height: '7px',
  flexShrink: 0,
  borderRadius: '50%',
  backgroundColor: 'var(--accent-emerald)',
  boxShadow: '0 0 8px rgba(16, 185, 129, 0.6)',
  marginLeft: '0.15rem',
};

const navListStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.35rem',
  listStyle: 'none',
};

const navLinkStyles = (isActive: boolean): React.CSSProperties => ({
  display: 'inline-block',
  padding: '0.45rem 0.85rem',
  fontSize: '0.875rem',
  fontWeight: 500,
  color: isActive ? 'var(--accent-lavender)' : 'var(--text-secondary)',
  backgroundColor: isActive ? 'var(--accent-lavender-dim)' : 'transparent',
  border: isActive ? '1px solid var(--border-active)' : '1px solid transparent',
  borderRadius: 'var(--radius-sm)',
  textDecoration: 'none',
  transition: 'all var(--transition-fast)',
});

const themeButtonStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '36px',
  height: '36px',
  borderRadius: 'var(--radius-sm)',
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
  cursor: 'pointer',
  transition: 'all var(--transition-fast)',
};

const resumeButtonStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.45rem',
  fontSize: '0.825rem',
  fontWeight: 600,
  padding: '0.42rem 0.75rem',
  borderRadius: 'var(--radius-sm)',
  backgroundColor: 'var(--accent-lavender-dim)',
  border: '1px solid var(--border-active)',
  color: 'var(--accent-lavender)',
  textDecoration: 'none',
  transition: 'all var(--transition-fast)',
};

const rightActionsStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  flexShrink: 0,
};

const systemBadgeStyles = (isActive: boolean): React.CSSProperties => ({
  display: 'flex',
  alignItems: 'center',
  gap: '0.35rem',
  fontSize: '0.72rem',
  fontWeight: 600,
  letterSpacing: '0.05em',
  padding: '0.42rem 0.65rem',
  borderRadius: 'var(--radius-sm)',
  background: isActive ? 'var(--accent-lavender-dim)' : 'var(--bg-card)',
  border: isActive ? '1px solid var(--border-active)' : '1px solid var(--border-subtle)',
  color: isActive ? 'var(--accent-lavender)' : 'var(--text-secondary)',
  textDecoration: 'none',
  cursor: 'pointer',
  transition: 'all var(--transition-fast)',
});
