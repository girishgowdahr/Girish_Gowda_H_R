import React, { useEffect, useState } from 'react';
import { Layers, FolderGit2, ExternalLink, Star, Filter, Terminal, BookOpen } from 'lucide-react';
import { GithubIcon } from '../../design-system/components/SocialIcons';
import { getProjects } from '../../core/api/portfolioApi';
import { PublicProject } from '../../core/api/types';
import { hasLiveDemo, sortLiveFirst } from '../../core/utils/projectOrder';

export const ProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<PublicProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    let mounted = true;
    getProjects()
      .then((data) => {
        if (mounted) {
          setProjects(sortLiveFirst(data));
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div style={containerStyles}>
        <div style={loadingStyles}>
          <p>Loading projects inventory...</p>
        </div>
      </div>
    );
  }

  const LIVE_FILTER = 'Live Demos';
  const categories = [
    'All',
    ...(projects.some(hasLiveDemo) ? [LIVE_FILTER] : []),
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];
  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : activeCategory === LIVE_FILTER
        ? projects.filter(hasLiveDemo)
        : projects.filter((p) => p.category === activeCategory);

  return (
    <div style={containerStyles}>
      <header style={headerStyles}>
        <div style={taglineBadgeStyles}>
          <Layers size={14} color="var(--accent-primary)" />
          <span>ENGINEERING PORTFOLIO</span>
        </div>
        <h1 style={titleStyles}>Featured Projects</h1>
        <p style={subtitleStyles}>
          Architectural designs, high-throughput microservices, distributed systems, and client-side encryption.
        </p>
      </header>

      {/* Engineering Showcase Spotlight */}
      <section style={operativeHeroStyles} aria-label="Systems Engineering & Architecture Spotlight">
        <div style={operativeHeroContentStyles}>
          <div style={taglineBadgeStyles}>
            <Terminal size={14} color="var(--accent-primary)" />
            <span>SYSTEMS &amp; DISTRIBUTED ARCHITECTURES</span>
          </div>
          <h2 style={operativeHeroTitleStyles}>Systems Engineering &amp; Resilient Architecture</h2>
          <p style={operativeHeroDescStyles}>
            Full-stack engineering featuring high-performance Java microservices, responsive React &amp; TypeScript interfaces, resilient relational schemas, and research in self-healing architectures.
          </p>
          <div style={operativeTechPillsStyles}>
            <span style={pillStyles}>Java / Spring Boot</span>
            <span style={pillStyles}>React / TypeScript</span>
            <span style={pillStyles}>PostgreSQL &amp; Redis</span>
            <span style={pillStyles}>Distributed Systems</span>
          </div>
        </div>
        <div style={operativeAvatarWrapperStyles}>
          <img
            src={`${(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}/assets/girish_portrait.webp`}
            alt="Girish Gowda H R - Software Engineer"
            width={400}
            height={500}
            style={operativeAvatarImgStyles}
          />
        </div>
      </section>

      {/* Filter Chips */}
      <div style={filterContainerStyles} role="toolbar" aria-label="Project category filter">
        <div style={filterLabelStyles}>
          <Filter size={14} />
          <span>Category:</span>
        </div>
        <div style={filterChipsStyles}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              style={{
                ...filterChipStyles,
                ...(activeCategory === cat ? activeChipStyles : {}),
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={gridStyles}>
        {filteredProjects.map((project) => {
          const liveDemoUrl = project.liveUrl || project.demoUrl;
          const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
          const screenshotSrc = project.screenshotUrl
            ? `${base}${project.screenshotUrl.startsWith('/') ? '' : '/'}${project.screenshotUrl}`
            : null;
          return (
            <article
              key={project.slug}
              style={cardStyles}
              aria-labelledby={`project-${project.slug}-title`}
            >
              {screenshotSrc && (
                <div style={screenshotWrapperStyles}>
                  <img
                    src={screenshotSrc}
                    alt={project.screenshotAlt || `${project.title} preview screenshot`}
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    style={screenshotImgStyles}
                  />
                </div>
              )}

              <div style={cardHeaderStyles}>
                <div style={headerTopStyles}>
                  <span style={categoryBadgeStyles}>{project.category}</span>
                  {project.featured && (
                    <span style={featuredBadgeStyles}>
                      <Star size={12} fill="var(--accent-amber)" color="var(--accent-amber)" />
                      <span>Featured System</span>
                    </span>
                  )}
                </div>

                <h2 id={`project-${project.slug}-title`} style={projectTitleStyles}>
                  {project.title}
                </h2>
                <p style={taglineStyles}>{project.tagline}</p>
              </div>

              <p style={descriptionStyles}>{project.description}</p>

              <div style={techContainerStyles}>
                {project.technologies.map((tech) => (
                  <span key={tech} style={techBadgeStyles}>
                    {tech}
                  </span>
                ))}
              </div>

              <div style={actionRowStyles}>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkButtonStyles}
                    aria-label={`GitHub source code for ${project.title}`}
                  >
                    <GithubIcon size={15} />
                    <span>GitHub</span>
                    <ExternalLink size={12} />
                  </a>
                )}

                {project.paperUrl && (
                  <a
                    href={project.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkButtonStyles}
                    aria-label={`Research paper for ${project.title}`}
                  >
                    <BookOpen size={15} />
                    <span>Paper</span>
                    <ExternalLink size={12} />
                  </a>
                )}

                {liveDemoUrl && (
                  <a
                    href={liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={primaryLinkButtonStyles}
                    aria-label={`Open Live Demo for ${project.title}`}
                  >
                    <FolderGit2 size={15} />
                    <span>Live Demo</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

const containerStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
};

const headerStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
};

const taglineBadgeStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.4rem',
  fontSize: '0.75rem',
  fontWeight: 700,
  letterSpacing: '0.08em',
  color: 'var(--accent-primary)',
  backgroundColor: 'rgba(165, 180, 252, 0.08)',
  padding: '0.3rem 0.7rem',
  borderRadius: '9999px',
  border: '1px solid rgba(165, 180, 252, 0.25)',
  alignSelf: 'flex-start',
};

const titleStyles: React.CSSProperties = {
  fontSize: '2.5rem',
  fontWeight: 800,
  letterSpacing: '-0.02em',
  color: 'var(--text-primary)',
};

const subtitleStyles: React.CSSProperties = {
  fontSize: '1.05rem',
  color: 'var(--text-muted)',
};

const filterContainerStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '0.75rem',
};

const filterLabelStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  fontSize: '0.85rem',
  color: 'var(--text-muted)',
  fontWeight: 600,
};

const filterChipsStyles: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.5rem',
};

const filterChipStyles: React.CSSProperties = {
  minHeight: '40px',
  padding: '0.45rem 0.9rem',
  borderRadius: '9999px',
  backgroundColor: 'var(--bg-chip)',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-secondary)',
  fontSize: '0.82rem',
  fontWeight: 600,
  cursor: 'pointer',
  transition: 'all 0.15s ease',
};

const activeChipStyles: React.CSSProperties = {
  backgroundColor: 'var(--accent-primary)',
  color: 'var(--text-on-accent)',
  borderColor: 'var(--accent-primary)',
};

const gridStyles: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
  gap: '1.5rem',
};

const cardStyles: React.CSSProperties = {
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: '12px',
  padding: '1.75rem',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: '1.25rem',
  transition: 'border-color 0.2s ease',
};

const cardHeaderStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
};

const headerTopStyles: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '0.5rem',
};

const categoryBadgeStyles: React.CSSProperties = {
  fontSize: '0.7rem',
  fontWeight: 700,
  color: 'var(--accent-primary)',
  backgroundColor: 'var(--accent-lavender-dim)',
  padding: '0.2rem 0.5rem',
  borderRadius: '4px',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  border: '1px solid var(--border-subtle)',
};

const featuredBadgeStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem',
  fontSize: '0.7rem',
  color: 'var(--accent-amber)',
  backgroundColor: 'var(--accent-amber-dim)',
  padding: '0.2rem 0.5rem',
  borderRadius: '4px',
  fontWeight: 600,
};

const screenshotWrapperStyles: React.CSSProperties = {
  width: '100%',
  aspectRatio: '16 / 9',
  borderRadius: '8px',
  overflow: 'hidden',
  backgroundColor: 'var(--bg-card-subtle)',
  border: '1px solid var(--border-subtle)',
};

const screenshotImgStyles: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'top center',
  display: 'block',
};

const projectTitleStyles: React.CSSProperties = {
  fontSize: '1.25rem',
  fontWeight: 700,
  color: 'var(--text-primary)',
};

const taglineStyles: React.CSSProperties = {
  fontSize: '0.85rem',
  color: 'var(--text-muted)',
};

const descriptionStyles: React.CSSProperties = {
  fontSize: '0.9rem',
  color: 'var(--text-secondary)',
  lineHeight: 1.55,
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
};

const techContainerStyles: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.4rem',
  marginTop: 'auto',
};

const techBadgeStyles: React.CSSProperties = {
  fontSize: '0.75rem',
  backgroundColor: 'var(--bg-chip)',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
  padding: '0.2rem 0.5rem',
  borderRadius: '4px',
  fontWeight: 500,
};

const actionRowStyles: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0.75rem',
  borderTop: '1px solid var(--border-subtle)',
  paddingTop: '1rem',
};

const linkButtonStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.4rem',
  minHeight: '38px',
  fontSize: '0.85rem',
  color: 'var(--text-primary)',
  backgroundColor: 'var(--bg-chip)',
  border: '1px solid var(--border-subtle)',
  padding: '0.45rem 0.85rem',
  borderRadius: '8px',
  textDecoration: 'none',
  fontWeight: 600,
  transition: 'color 0.15s ease',
};

const primaryLinkButtonStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.4rem',
  minHeight: '38px',
  fontSize: '0.85rem',
  color: 'var(--text-on-accent)',
  backgroundColor: 'var(--accent-primary)',
  padding: '0.45rem 0.85rem',
  borderRadius: '8px',
  textDecoration: 'none',
  fontWeight: 700,
};

const loadingStyles: React.CSSProperties = {
  padding: '4rem 1rem',
  textAlign: 'center',
  color: 'var(--text-muted)',
};

const operativeHeroStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: '2rem',
  padding: '2rem',
  backgroundColor: 'var(--bg-card)',
  borderRadius: '12px',
  border: '1px solid var(--border-subtle)',
  boxShadow: 'var(--shadow-card)',
};

const operativeHeroContentStyles: React.CSSProperties = {
  flex: '1 1 360px',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.85rem',
};

const operativeHeroTitleStyles: React.CSSProperties = {
  fontSize: '1.6rem',
  fontWeight: 800,
  letterSpacing: '-0.01em',
  color: 'var(--text-primary)',
};

const operativeHeroDescStyles: React.CSSProperties = {
  fontSize: '0.95rem',
  color: 'var(--text-secondary)',
  lineHeight: 1.6,
  maxWidth: '600px',
};

const operativeTechPillsStyles: React.CSSProperties = {
  display: 'flex',
  gap: '0.5rem',
  flexWrap: 'wrap',
  marginTop: '0.25rem',
};

const pillStyles: React.CSSProperties = {
  fontSize: '0.75rem',
  fontWeight: 600,
  color: 'var(--accent-primary)',
  backgroundColor: 'rgba(165, 180, 252, 0.08)',
  border: '1px solid rgba(165, 180, 252, 0.25)',
  padding: '0.25rem 0.65rem',
  borderRadius: '6px',
};

const operativeAvatarWrapperStyles: React.CSSProperties = {
  flex: '0 0 auto',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  maxHeight: '380px',
};

const operativeAvatarImgStyles: React.CSSProperties = {
  maxHeight: '260px',
  width: 'auto',
  maxWidth: '100%',
  objectFit: 'cover',
  borderRadius: '12px',
  border: '1px solid var(--border-subtle)',
  boxShadow: 'var(--shadow-card)',
};
