import { sortLiveFirst } from '../../core/utils/projectOrder';
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Code2,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { ResearchPublicationsSection } from '../../design-system/components/ResearchPublicationsSection';
import { LinkedinIcon } from '../../design-system/components/SocialIcons';
import { getPortfolioSummary } from '../../core/api/portfolioApi';
import { PublicPortfolioSummary } from '../../core/api/types';

export const LobbyPage: React.FC = () => {
  const [summary, setSummary] = useState<PublicPortfolioSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 280);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let mounted = true;
    getPortfolioSummary()
      .then((data) => {
        if (mounted) {
          setSummary(data);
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

  const baseUrl = useMemo(() => {
    return (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  }, []);

  const photoUrl = `${baseUrl}/assets/girish_portrait.webp`;
  const profile = summary?.profile;
  const projects = sortLiveFirst(summary?.featuredProjects || []);
  const skillCategories = summary?.skillCategories || [];
  const educations = summary?.education || [];
  const publications = summary?.publications || [];

  const bcaEntry = educations.find((e) => e.degree.toUpperCase().includes('BCA'));
  const mcaEntry = educations.find((e) => e.degree.toUpperCase().includes('MCA'));
  const bcaScoreDisplay = bcaEntry?.gradeOrGpa?.match(/[\d.]+/)?.[0] || '8.91';
  const mcaYearDisplay = String(mcaEntry?.endYear || '2027');

  const skillGroupIcon = (index: number) => {
    const mod = index % 4;
    if (mod === 0) return <Code2 size={20} color="var(--accent-lavender)" />;
    if (mod === 1) return <Layers size={20} color="var(--accent-lavender)" />;
    if (mod === 2) return <Database size={20} color="var(--accent-lavender)" />;
    return <Terminal size={20} color="var(--accent-lavender)" />;
  };

  return (
    <div style={{ ...pageContainerStyles, minHeight: loading ? '100vh' : undefined }}>
      {/* 1. HERO SECTION */}
      <section style={heroSectionStyles} aria-labelledby="hero-title">
        <div style={heroContentColStyles}>
          <div style={statusBadgeContainerStyles}>
            <span style={statusBadgeStyles}>
              <span style={statusDotStyles} />
              <span>Available for Software Engineering Roles ({mcaYearDisplay}) · RVCE MCA Scholar</span>
            </span>
          </div>

          <h1 id="hero-title" style={heroTitleStyles}>
            Welcome to <span style={highlightNameStyles}>{profile?.fullName || 'Girish Gowda H R'}</span>
          </h1>

          <p style={heroMottoStyles}>
            {profile?.headline || 'Software Engineer | Java, SQL & Full-Stack Development'}
          </p>

          <p style={heroBioStyles}>
            {profile?.bio ||
              'MCA student at RV College of Engineering with a strong foundation in Java, SQL, and web development, and hands-on experience across the full software development lifecycle, from design and coding to testing and deployment. Co-authored an IEEE-published research paper on a Digital Twin-enabled self-healing web application, demonstrating applied system design and distributed computing skills. Comfortable working in agile, collaborative team environments and building reusable software components. Seeking a University Hire Software Engineer role to deliver innovative digital solutions and grow within a global engineering team.'}
          </p>

          <div style={heroActionsRowStyles}>
            <Link to="/projects" style={primaryButtonStyles}>
              <span>Explore Featured Projects</span>
              <ArrowRight size={16} />
            </Link>

            <a
              href={`${baseUrl}/resume/Girish_Gowda_H_R_Resume.pdf`}
              download="Girish_Gowda_H_R_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={secondaryButtonStyles}
              aria-label="Download Resume (PDF) for Girish Gowda H R"
            >
              <Download size={15} />
              <span>Download Resume (PDF)</span>
            </a>
          </div>

          <div style={quickMetaRowStyles}>
            <span style={metaItemStyles}>
              <MapPin size={14} color="var(--accent-lavender)" />
              <span>{profile?.location || 'Bengaluru, Karnataka'}</span>
            </span>
            <span style={metaDividerStyles}>•</span>
            <a
              href={`mailto:${profile?.email || 'girishgowda0428@gmail.com'}`}
              style={metaLinkStyles}
              title="Send email to Girish Gowda H R"
            >
              <Mail size={14} color="var(--accent-lavender)" />
              <span>{profile?.email || 'girishgowda0428@gmail.com'}</span>
            </a>
            <span style={metaDividerStyles}>•</span>
            <a
              href={profile?.githubUrl || 'https://github.com/girishgowdahr'}
              target="_blank"
              rel="noopener noreferrer"
              style={metaLinkStyles}
              title="View Girish Gowda H R on GitHub"
            >
              <Terminal size={14} color="var(--accent-lavender)" />
              <span>github.com/girishgowdahr</span>
            </a>
            <span style={metaDividerStyles}>•</span>
            <a
              href={profile?.linkedinUrl || 'https://www.linkedin.com/in/girish-gowda-h-r-68992924b/'}
              target="_blank"
              rel="noopener noreferrer"
              style={metaLinkStyles}
              title="View Girish Gowda H R on LinkedIn"
            >
              <LinkedinIcon size={14} color="var(--accent-lavender)" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Hero Visual: Authentic Professional Portrait */}
        <div style={heroPortraitColStyles}>
          <div style={portraitCardWrapperStyles}>
            <div style={portraitGlowBackdropStyles} />
            <div style={portraitContainerStyles}>
              <img
                src={photoUrl}
                alt="Girish Gowda H R - Aspiring Software Engineer"
                className="portfolio-hero-portrait-img"
                width={400}
                height={500}
                loading="eager"
                fetchPriority="high"
              />
              <div style={portraitCaptionOverlayStyles}>
                <div style={portraitCaptionTextColStyles}>
                  <span style={portraitNameTagStyles}>{profile?.fullName || 'Girish Gowda H R'}</span>
                  <span style={portraitRoleTagStyles}>
                    Aspiring Software Engineer · RVCE MCA &apos;{mcaYearDisplay.slice(-2)}
                  </span>
                </div>
                <div style={verifiedBadgeStyles}>
                  <CheckCircle2 size={13} color="var(--accent-lavender)" />
                  <span>Verified Profile</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY ENGINEERING METRICS */}
      <section style={metricsSectionStyles} aria-label="Key Engineering Metrics">
        <div style={metricCardStyles}>
          <span style={metricNumberStyles}>{loading ? '—' : publications.length}</span>
          <span style={metricLabelStyles}>Research Publications</span>
          <p style={metricDescStyles}>
            Verified academic papers across JOIREM (ForestGuard AI) and IEEE (Digital Twin).
          </p>
        </div>

        <div style={metricCardStyles}>
          <span style={metricNumberStyles}>{loading ? '—' : projects.length}</span>
          <span style={metricLabelStyles}>Engineering Projects</span>
          <p style={metricDescStyles}>
            Full-stack systems, analytics platforms, and academic software engineering projects.
          </p>
        </div>

        <div style={metricCardStyles}>
          <span style={metricNumberStyles}>{bcaScoreDisplay}</span>
          <span style={metricLabelStyles}>BCA Degree CGPA</span>
          <p style={metricDescStyles}>
            {bcaEntry?.institution || 'Vidyavahini First Grade College'} ({bcaEntry?.gradeOrGpa || 'CGPA 8.91/10.0'}).
          </p>
        </div>

        <div style={metricCardStyles}>
          <span style={metricNumberStyles}>{mcaYearDisplay}</span>
          <span style={metricLabelStyles}>Expected MCA Graduation</span>
          <p style={metricDescStyles}>
            {mcaEntry?.institution || 'RV College of Engineering'}, Bengaluru.
          </p>
        </div>
      </section>

      {/* 3. FEATURED ENGINEERING PROJECTS */}
      <section style={sectionStyles} aria-labelledby="featured-projects-title">
        <div style={sectionHeaderStyles}>
          <div style={sectionEyebrowStyles}>
            <Code2 size={16} color="var(--accent-lavender)" />
            <span>APPLIED SYSTEM DESIGN &amp; RESEARCH</span>
          </div>
          <h2 id="featured-projects-title" style={sectionTitleStyles}>
            Featured Engineering Projects
          </h2>
          <p style={sectionSubtitleStyles}>
            Projects loaded directly from verified portfolio data. Live Demo links appear only for live deployed systems.
          </p>
        </div>

        <div style={projectsGridStyles}>
          {projects.slice(0, 4).map((project) => {
            const realLiveUrl = project.liveUrl || project.demoUrl;
            return (
              <article key={project.slug} style={projectCardStyles}>
                <div style={projectCardHeaderStyles}>
                  <div style={projectTaglineBadgeStyles}>
                    <Sparkles size={12} color="var(--accent-lavender)" />
                    <span>{project.tagline}</span>
                  </div>
                  <span style={projectTypeTagStyles}>{project.category}</span>
                </div>

                <h3 style={projectTitleStyles}>{project.title}</h3>

                <p style={projectDescStyles}>{project.description}</p>

                <div style={techPillsRowStyles}>
                  {project.technologies.map((tech) => (
                    <span key={tech} style={techPillStyles}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div style={projectCardFooterStyles}>
                  {realLiveUrl && (
                    <a
                      href={realLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={projectCardLinkStyles}
                      aria-label={`Open ${project.title} Live Demo`}
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...projectCardLinkStyles, color: 'var(--text-secondary)' }}
                      aria-label={`GitHub Source for ${project.title}`}
                    >
                      <span>GitHub Source</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {!realLiveUrl && !project.githubUrl && (
                    <Link to="/projects" style={projectCardLinkStyles}>
                      <span>View Project Details</span>
                      <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {projects.length > 4 && (
          <div style={{ marginTop: '1.5rem' }}>
            <Link to="/projects" style={projectCardLinkStyles}>
              <span>View all {projects.length} projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </section>

      {/* 4. TECHNICAL COMPETENCIES (Synced with public-content.json) */}
      <section style={sectionStyles} aria-labelledby="skills-matrix-title">
        <div style={sectionHeaderStyles}>
          <div style={sectionEyebrowStyles}>
            <Layers size={16} color="var(--accent-lavender)" />
            <span>CORE COMPETENCIES</span>
          </div>
          <h2 id="skills-matrix-title" style={sectionTitleStyles}>
            Technical Skills &amp; Engineering Disciplines
          </h2>
          <p style={sectionSubtitleStyles}>
            Strong foundational computer science concepts paired with hands-on full-stack implementation capabilities.
          </p>
        </div>

        <div style={skillsGridStyles}>
          {skillCategories.map((cat, idx) => (
            <div key={cat.name} style={skillCardStyles}>
              <div style={skillCardHeaderStyles}>
                {skillGroupIcon(idx)}
                <h3 style={skillGroupTitleStyles}>{cat.name}</h3>
              </div>
              <div style={skillListStyles}>
                {cat.items.map((item) => (
                  <span key={item.name} style={skillPillStyles}>
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ACADEMIC FOUNDATION (Synced with public-content.json) */}
      <section style={sectionStyles} aria-labelledby="academic-foundation-title">
        <div style={sectionHeaderStyles}>
          <div style={sectionEyebrowStyles}>
            <GraduationCap size={16} color="var(--accent-lavender)" />
            <span>ACADEMIC MERIT</span>
          </div>
          <h2 id="academic-foundation-title" style={sectionTitleStyles}>
            Education &amp; Credentials
          </h2>
        </div>

        <div style={timelineGridStyles}>
          {educations.map((edu, index) => (
            <div key={`${edu.degree}-${index}`} style={timelineCardStyles}>
              <div style={timelineHeaderStyles}>
                <span style={timelineYearBadgeStyles}>
                  {edu.startYear && edu.startYear > 0
                    ? `${edu.startYear} – ${edu.endYear || 'Present'}`
                    : `Completed ${edu.endYear}`}
                </span>
                {edu.gradeOrGpa ? (
                  <span style={timelineDistinctionTagStyles}>{edu.gradeOrGpa}</span>
                ) : (
                  <span style={timelineStatusTagStyles}>In Progress</span>
                )}
              </div>
              <h3 style={timelineDegreeStyles}>
                {edu.degree} — {edu.fieldOfStudy}
              </h3>
              <p style={timelineInstitutionStyles}>{edu.institution}</p>
              {edu.description && <p style={timelineDescStyles}>{edu.description}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* 5.5 RESEARCH & PUBLICATIONS (Synced with public-content.json) */}
      <ResearchPublicationsSection publications={publications} />

      {/* 6. RECRUITER CONTACT BANNER */}
      <section style={contactBannerStyles} aria-label="Recruiter Contact Card">
        <div style={contactContentStyles}>
          <h2 style={contactTitleStyles}>Looking for an ambitious, fundamentals-focused Software Engineer?</h2>
          <p style={contactSubtitleStyles}>
            Seeking a University Hire Software Engineer role ({mcaYearDisplay}) to deliver reliable full-stack and
            distributed software solutions.
          </p>
          <div style={contactActionsRowStyles}>
            <a
              href={`mailto:${profile?.email || 'girishgowda0428@gmail.com'}`}
              style={primaryButtonStyles}
            >
              <Mail size={16} />
              <span>Connect via Email</span>
            </a>
            <a
              href={`${baseUrl}/resume/Girish_Gowda_H_R_Resume.pdf`}
              download="Girish_Gowda_H_R_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={secondaryButtonStyles}
            >
              <Download size={15} />
              <span>Download Official Resume</span>
            </a>
            <a
              href={profile?.githubUrl || 'https://github.com/girishgowdahr'}
              target="_blank"
              rel="noopener noreferrer"
              style={secondaryButtonStyles}
            >
              <ExternalLink size={15} />
              <span>View GitHub Repositories</span>
            </a>
          </div>
        </div>
      </section>

      {/* Mobile Sticky "Hire me" Bar */}
      <aside className="portfolio-mobile-hire-bar" aria-label="Quick Hire Actions">
        <span style={hireBarLabelStyles}>Hire me</span>
        <div style={hireBarActionsStyles}>
          <a
            href={`mailto:${profile?.email || 'girishgowda0428@gmail.com'}`}
            style={hireSecondaryBtnStyles}
          >
            <Mail size={14} />
            <span>Email</span>
          </a>
          <a
            href={`${baseUrl}/resume/Girish_Gowda_H_R_Resume.pdf`}
            download="Girish_Gowda_H_R_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={hirePrimaryBtnStyles}
            aria-label="Resume PDF (Hire me bar)"
          >
            <Download size={14} />
            <span>Resume</span>
          </a>
        </div>
      </aside>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          className="portfolio-back-to-top"
          aria-label="Back to top"
          onClick={() => {
            const prefersReduced =
              typeof window.matchMedia === 'function' &&
              window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
          }}
        >
          <ArrowUp size={15} />
          <span>Back to top</span>
        </button>
      )}
    </div>
  );
};

const pageContainerStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '4.5rem',
  width: '100%',
};

const heroSectionStyles: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
  gap: '3rem',
  alignItems: 'center',
  padding: '1rem 0 2rem',
};

const heroContentColStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
  minWidth: 0,
};

const statusBadgeContainerStyles: React.CSSProperties = {
  display: 'inline-flex',
};

const statusBadgeStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  padding: '0.4rem 0.85rem',
  fontSize: '0.8rem',
  fontWeight: 600,
  letterSpacing: '0.03em',
  color: 'var(--accent-lavender)',
  backgroundColor: 'var(--accent-lavender-dim)',
  border: '1px solid rgba(165, 180, 252, 0.28)',
  borderRadius: 'var(--radius-full)',
};

const statusDotStyles: React.CSSProperties = {
  width: '7px',
  height: '7px',
  flexShrink: 0,
  borderRadius: '50%',
  backgroundColor: 'var(--accent-emerald)',
  boxShadow: '0 0 8px rgba(16, 185, 129, 0.7)',
};

const heroTitleStyles: React.CSSProperties = {
  fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
  fontWeight: 800,
  lineHeight: 1.15,
  letterSpacing: '-0.025em',
  color: 'var(--text-primary)',
};

const highlightNameStyles: React.CSSProperties = {
  color: 'var(--accent-lavender)',
  display: 'inline-block',
};

const heroMottoStyles: React.CSSProperties = {
  fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
  fontWeight: 600,
  lineHeight: 1.4,
  color: 'var(--text-primary)',
};

const heroBioStyles: React.CSSProperties = {
  fontSize: '1rem',
  lineHeight: 1.7,
  color: 'var(--text-secondary)',
  maxWidth: '640px',
};

const heroActionsRowStyles: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1rem',
  alignItems: 'center',
  marginTop: '0.5rem',
};

const primaryButtonStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  padding: '0.75rem 1.4rem',
  fontSize: '0.9rem',
  fontWeight: 600,
  color: 'var(--text-on-accent)',
  backgroundColor: 'var(--accent-lavender)',
  border: '1px solid var(--accent-lavender)',
  borderRadius: 'var(--radius-sm)',
  textDecoration: 'none',
  transition: 'transform var(--transition-fast), background-color var(--transition-fast), box-shadow var(--transition-fast)',
  boxShadow: 'var(--shadow-subtle)',
  cursor: 'pointer',
};

const hireBarLabelStyles: React.CSSProperties = {
  fontSize: '0.85rem',
  fontWeight: 700,
  color: 'var(--text-primary)',
  whiteSpace: 'nowrap',
};

const hireBarActionsStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
};

const hirePrimaryBtnStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  minHeight: '40px',
  padding: '0.45rem 0.9rem',
  borderRadius: 'var(--radius-sm)',
  backgroundColor: 'var(--accent-lavender)',
  color: 'var(--text-on-accent)',
  fontSize: '0.825rem',
  fontWeight: 700,
  textDecoration: 'none',
};

const hireSecondaryBtnStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  minHeight: '40px',
  padding: '0.45rem 0.9rem',
  borderRadius: 'var(--radius-sm)',
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
  fontSize: '0.825rem',
  fontWeight: 600,
  textDecoration: 'none',
};

const secondaryButtonStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  padding: '0.75rem 1.4rem',
  fontSize: '0.9rem',
  fontWeight: 600,
  color: 'var(--text-primary)',
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-sm)',
  textDecoration: 'none',
  transition: 'all var(--transition-fast)',
  cursor: 'pointer',
};

const quickMetaRowStyles: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0.75rem',
  marginTop: '0.75rem',
  fontSize: '0.825rem',
  color: 'var(--text-secondary)',
};

const metaItemStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
};

const metaLinkStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  color: 'var(--text-secondary)',
  textDecoration: 'none',
  transition: 'color var(--transition-fast)',
};

const metaDividerStyles: React.CSSProperties = {
  color: 'var(--border-subtle)',
};

const heroPortraitColStyles: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const portraitCardWrapperStyles: React.CSSProperties = {
  position: 'relative',
  width: '100%',
  maxWidth: '400px',
};

const portraitGlowBackdropStyles: React.CSSProperties = {
  position: 'absolute',
  inset: '-8px',
  background: 'radial-gradient(circle at 50% 50%, rgba(165, 180, 252, 0.15) 0%, transparent 70%)',
  borderRadius: 'var(--radius-xl)',
  filter: 'blur(20px)',
  zIndex: 0,
};

const portraitContainerStyles: React.CSSProperties = {
  position: 'relative',
  zIndex: 1,
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-lg)',
  overflow: 'hidden',
  boxShadow: 'var(--shadow-card)',
};

const portraitCaptionOverlayStyles: React.CSSProperties = {
  padding: '1rem 1.25rem',
  backgroundColor: 'var(--bg-secondary)',
  borderTop: '1px solid var(--border-subtle)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: '0.75rem',
};

const portraitCaptionTextColStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
};

const portraitNameTagStyles: React.CSSProperties = {
  fontSize: '0.9rem',
  fontWeight: 700,
  color: 'var(--text-primary)',
};

const portraitRoleTagStyles: React.CSSProperties = {
  fontSize: '0.75rem',
  fontWeight: 500,
  color: 'var(--accent-lavender)',
};

const verifiedBadgeStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  fontSize: '0.72rem',
  fontWeight: 600,
  color: 'var(--accent-lavender)',
  backgroundColor: 'var(--accent-lavender-dim)',
  padding: '0.25rem 0.6rem',
  borderRadius: 'var(--radius-full)',
  border: '1px solid rgba(165, 180, 252, 0.25)',
};

const metricsSectionStyles: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
  gap: '1.25rem',
};

const metricCardStyles: React.CSSProperties = {
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-md)',
  padding: '1.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.35rem',
};

const metricNumberStyles: React.CSSProperties = {
  fontSize: '2.25rem',
  fontWeight: 800,
  letterSpacing: '-0.025em',
  color: 'var(--accent-lavender)',
  lineHeight: 1.1,
};

const metricLabelStyles: React.CSSProperties = {
  fontSize: '0.95rem',
  fontWeight: 700,
  color: 'var(--text-primary)',
};

const metricDescStyles: React.CSSProperties = {
  fontSize: '0.8rem',
  lineHeight: 1.5,
  color: 'var(--text-secondary)',
  marginTop: '0.25rem',
};

const sectionStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
};

const sectionHeaderStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
};

const sectionEyebrowStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.4rem',
  fontSize: '0.75rem',
  fontWeight: 700,
  letterSpacing: '0.08em',
  color: 'var(--accent-lavender)',
  textTransform: 'uppercase',
};

const sectionTitleStyles: React.CSSProperties = {
  fontSize: 'clamp(1.5rem, 2.8vw, 2rem)',
  fontWeight: 800,
  letterSpacing: '-0.02em',
  color: 'var(--text-primary)',
};

const sectionSubtitleStyles: React.CSSProperties = {
  fontSize: '0.95rem',
  lineHeight: 1.6,
  color: 'var(--text-secondary)',
  maxWidth: '700px',
};

const projectsGridStyles: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
  gap: '1.5rem',
};

const projectCardStyles: React.CSSProperties = {
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-lg)',
  padding: '1.75rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const projectCardHeaderStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: '0.75rem',
};

const projectTaglineBadgeStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  fontSize: '0.7rem',
  fontWeight: 700,
  letterSpacing: '0.06em',
  color: 'var(--accent-lavender)',
  backgroundColor: 'var(--accent-lavender-dim)',
  padding: '0.25rem 0.55rem',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid rgba(165, 180, 252, 0.25)',
};

const projectTypeTagStyles: React.CSSProperties = {
  fontSize: '0.75rem',
  color: 'var(--text-secondary)',
  fontWeight: 500,
};

const projectTitleStyles: React.CSSProperties = {
  fontSize: '1.25rem',
  fontWeight: 700,
  color: 'var(--text-primary)',
  lineHeight: 1.35,
};

const projectDescStyles: React.CSSProperties = {
  fontSize: '0.9rem',
  lineHeight: 1.6,
  color: 'var(--text-secondary)',
};

const techPillsRowStyles: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.4rem',
  marginTop: 'auto',
  paddingTop: '0.5rem',
};

const techPillStyles: React.CSSProperties = {
  fontSize: '0.75rem',
  fontWeight: 600,
  color: 'var(--text-primary)',
  backgroundColor: 'var(--bg-secondary)',
  border: '1px solid var(--border-subtle)',
  padding: '0.25rem 0.6rem',
  borderRadius: 'var(--radius-sm)',
};

const projectCardFooterStyles: React.CSSProperties = {
  paddingTop: '0.75rem',
  borderTop: '1px solid var(--border-subtle)',
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1.1rem',
  alignItems: 'center',
};

const projectCardLinkStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.4rem',
  fontSize: '0.85rem',
  fontWeight: 600,
  color: 'var(--accent-lavender)',
  textDecoration: 'none',
};

const skillsGridStyles: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
  gap: '1.25rem',
};

const skillCardStyles: React.CSSProperties = {
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-md)',
  padding: '1.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const skillCardHeaderStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.6rem',
};

const skillGroupTitleStyles: React.CSSProperties = {
  fontSize: '1rem',
  fontWeight: 700,
  color: 'var(--text-primary)',
};

const skillListStyles: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.4rem',
};

const skillPillStyles: React.CSSProperties = {
  fontSize: '0.8rem',
  color: 'var(--text-secondary)',
  backgroundColor: 'var(--bg-secondary)',
  border: '1px solid var(--border-subtle)',
  padding: '0.3rem 0.65rem',
  borderRadius: 'var(--radius-sm)',
};

const timelineGridStyles: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
  gap: '1.25rem',
};

const timelineCardStyles: React.CSSProperties = {
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-md)',
  padding: '1.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
};

const timelineHeaderStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem',
  marginBottom: '0.25rem',
};

const timelineYearBadgeStyles: React.CSSProperties = {
  fontSize: '0.75rem',
  fontWeight: 700,
  color: 'var(--accent-lavender)',
};

const timelineStatusTagStyles: React.CSSProperties = {
  fontSize: '0.7rem',
  fontWeight: 600,
  color: 'var(--accent-emerald)',
  backgroundColor: 'rgba(16, 185, 129, 0.1)',
  padding: '0.15rem 0.45rem',
  borderRadius: 'var(--radius-xs)',
  border: '1px solid rgba(16, 185, 129, 0.25)',
};

const timelineDistinctionTagStyles: React.CSSProperties = {
  fontSize: '0.7rem',
  fontWeight: 600,
  color: 'var(--accent-blue)',
  backgroundColor: 'var(--accent-blue-dim)',
  padding: '0.15rem 0.45rem',
  borderRadius: 'var(--radius-xs)',
  border: '1px solid rgba(56, 189, 248, 0.25)',
};

const timelineDegreeStyles: React.CSSProperties = {
  fontSize: '1.05rem',
  fontWeight: 700,
  color: 'var(--text-primary)',
};

const timelineInstitutionStyles: React.CSSProperties = {
  fontSize: '0.875rem',
  fontWeight: 500,
  color: 'var(--text-secondary)',
};

const timelineDescStyles: React.CSSProperties = {
  fontSize: '0.825rem',
  lineHeight: 1.55,
  color: 'var(--text-secondary)',
  marginTop: '0.25rem',
};

const contactBannerStyles: React.CSSProperties = {
  backgroundColor: 'var(--bg-secondary)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-xl)',
  padding: 'clamp(2rem, 4vw, 3.5rem)',
  boxShadow: 'var(--shadow-card)',
};

const contactContentStyles: React.CSSProperties = {
  maxWidth: '780px',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const contactTitleStyles: React.CSSProperties = {
  fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)',
  fontWeight: 800,
  color: 'var(--text-primary)',
  lineHeight: 1.25,
};

const contactSubtitleStyles: React.CSSProperties = {
  fontSize: '0.95rem',
  lineHeight: 1.65,
  color: 'var(--text-secondary)',
};

const contactActionsRowStyles: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.75rem',
  marginTop: '0.75rem',
  alignItems: 'center',
};
