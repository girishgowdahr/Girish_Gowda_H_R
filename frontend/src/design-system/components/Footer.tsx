import React from 'react';
import { Shield, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { NavLink } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer style={footerStyles} className="portfolio-footer-with-sticky-offset">
      <div style={containerStyles}>
        <div style={brandColStyles}>
          <p style={copyrightStyles}>
            &copy; {new Date().getFullYear()} Girish Gowda H R · Aspiring Software Engineer
          </p>
          <p style={disclaimerStyles}>
            MCA Candidate @ RV College of Engineering, Bengaluru · Co-author, IEEE Research (2026)
          </p>
        </div>

        <div style={linksColStyles}>
          <a
            href="https://github.com/girishgowdahr"
            target="_blank"
            rel="noopener noreferrer"
            style={linkStyles}
            aria-label="GitHub Profile"
          >
            <GithubIcon size={14} />
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/girish-gowda-h-r-68992924b/"
            target="_blank"
            rel="noopener noreferrer"
            style={linkStyles}
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={14} />
            <span>LinkedIn</span>
          </a>

          <a
            href="mailto:girishgowda0428@gmail.com"
            style={linkStyles}
            aria-label="Email Girish Gowda H R"
          >
            <Mail size={14} />
            <span>Email</span>
          </a>

          <NavLink
            to="/privacy"
            style={linkStyles}
            aria-label="Privacy Notice"
          >
            <Shield size={14} />
            <span>Privacy</span>
          </NavLink>
        </div>
      </div>
    </footer>
  );
};

const footerStyles: React.CSSProperties = {
  marginTop: 'auto',
  borderTop: '1px solid var(--border-subtle)',
  backgroundColor: 'var(--bg-main)',
  padding: '2.5rem 1.5rem',
};

const containerStyles: React.CSSProperties = {
  maxWidth: '1240px',
  margin: '0 auto',
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '1.5rem',
};

const brandColStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.35rem',
};

const copyrightStyles: React.CSSProperties = {
  fontSize: '0.9rem',
  fontWeight: 600,
  color: 'var(--text-primary)',
};

const disclaimerStyles: React.CSSProperties = {
  fontSize: '0.8rem',
  color: 'var(--text-secondary)',
};

const linksColStyles: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '1.5rem',
};

const linkStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.4rem',
  fontSize: '0.85rem',
  color: 'var(--text-secondary)',
  textDecoration: 'none',
  transition: 'color var(--transition-fast)',
};
