import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AboutPage } from '../src/modules/about/AboutPage';
import { SkillsPage } from '../src/modules/skills/SkillsPage';
import { ProjectsPage } from '../src/modules/projects/ProjectsPage';
import { ExperiencePage } from '../src/modules/experience/ExperiencePage';
import { EducationPage } from '../src/modules/education/EducationPage';
import { PrivacyNoticePage } from '../src/modules/privacy/PrivacyNoticePage';
import { clearPortfolioCache } from '../src/core/api/portfolioApi';
import axe from 'axe-core';

// Test fixture based on confirmed owner resume data
const confirmedSummary = {
  profile: {
    fullName: 'Girish Gowda H R',
    headline: 'Software Engineer | Java, SQL & Full-Stack Development',
    bio: 'MCA student at RV College of Engineering with a strong foundation in Java, SQL, and web development.',
    location: 'Bengaluru, Karnataka',
    resumeUrl: '/api/v1/public/portfolio/resume',
  },
  skillCategories: [
    {
      name: 'Programming Languages',
      sortOrder: 1,
      items: [
        { name: 'Java (OOP, Collections, Exception Handling, File Handling)', proficiency: 'Advanced', yearsOfExperience: 3.0, isFeatured: true },
        { name: 'Python', proficiency: 'Proficient', yearsOfExperience: 2.0, isFeatured: false },
        { name: 'SQL', proficiency: 'Advanced', yearsOfExperience: 3.0, isFeatured: true },
      ],
    },
  ],
  featuredProjects: [
    {
      slug: 'rentloop',
      title: 'RentLoop – Real-Time Peer-to-Peer Rental Marketplace',
      tagline: 'Intelligent Booking & Trust Management Platform',
      description: 'Peer-to-peer rental marketplace with Socket.IO real-time messaging and conflict-free booking.',
      category: 'Full-Stack Systems',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Socket.IO', 'Vite', 'Cloudflare Pages', 'Render'],
      githubUrl: 'https://github.com/girishgowdahr/rentloop',
      liveUrl: 'https://rentloop-bj3.pages.dev/',
      screenshotUrl: '/assets/projects/rentloop.webp',
      screenshotAlt: 'RentLoop screenshot',
      featured: true,
      sortOrder: 1,
    },
    {
      slug: 'url-shortener',
      title: 'Automated URL Shortener with Analytics V2',
      tagline: 'MCA Semester III Project-Based Learning (PBL)',
      description: 'Full-stack MERN URL shortener with custom aliases, expiration, QR codes, and CSV exports.',
      category: 'Full-Stack Systems',
      technologies: ['React 18', 'Node.js', 'Express.js', 'MongoDB', 'Vite'],
      githubUrl: 'https://github.com/girishgowdahr/FSAD_PBL',
      featured: true,
      sortOrder: 2,
    },
    {
      slug: 'portfolio',
      title: 'Personal Engineering Portfolio',
      tagline: 'Public Portfolio & Modular Identity Platform',
      description: 'Responsive React 19 and TypeScript portfolio backed by Spring Boot and Flyway.',
      category: 'Full-Stack Systems',
      technologies: ['React 19', 'TypeScript', 'Vite', 'Spring Boot'],
      githubUrl: 'https://github.com/girishgowdahr/Girish_Gowda_H_R',
      liveUrl: 'https://girishgowdahr.is-a.dev/',
      screenshotUrl: '/assets/projects/portfolio.webp',
      screenshotAlt: 'Portfolio screenshot',
      featured: true,
      sortOrder: 3,
    },
    {
      slug: 'digital-twin',
      title: 'Digital Twin-Enabled Self-Healing Web Application',
      tagline: 'Team Project (3 members)',
      description: 'Designed and implemented a self-healing web application using Digital Twin technology to monitor systems and auto-recover from failures.',
      category: 'Software Engineering',
      technologies: ['Java', 'Servlet', 'HTML', 'CSS', 'SQL'],
      featured: true,
      sortOrder: 3,
    },
    {
      slug: 'population',
      title: 'Population Analysis of Karnataka Districts',
      tagline: 'Academic Project',
      description: 'Built a C-language application to ingest, process, and display census-style population data for Karnataka districts.',
      category: 'Software Engineering',
      technologies: ['C', 'File handling', 'CLI'],
      featured: false,
      sortOrder: 4,
    },
  ],
  experience: [],
  education: [
    {
      institution: 'RV College of Engineering',
      degree: 'MCA',
      fieldOfStudy: 'Computer Applications',
      startYear: 2025,
      endYear: 2027,
      description: 'In progress. Expected completion: 2027',
      sortOrder: 1,
    },
    {
      institution: 'Vidyavahini First Grade College',
      degree: 'BCA',
      fieldOfStudy: 'Computer Applications',
      startYear: 2021,
      endYear: 2024,
      gradeOrGpa: 'CGPA 8.91/10.0',
      sortOrder: 2,
    },
  ],
  certificates: [
    {
      name: 'Certified Fitness Trainer',
      issuingOrganization: 'Indian Institute of Skill Development Training',
      description: 'Reflects discipline, goal orientation, and continuous learning.',
      sortOrder: 1,
    },
  ],
  publications: [
    {
      id: 'pub-joirem-forestguard',
      title: 'ForestGuard AI: A Dual-Model Wildfire and Smoke Detection System Using MobileNetV2 and YOLO11n',
      publisher: 'JOIREM',
      journal: 'Journal of International Research for Engineering & Management (JOIREM)',
      year: '2026',
      publicationDate: 'November 2026',
      volume: '04',
      issue: '12',
      issn: '3107-6696',
      authors: ['Girish Gowda H R', 'Pruthvi S', 'Dr. Divya T L'],
      state: 'Published',
      doi: '10.5281/zenodo.24739838',
      doiUrl: 'https://doi.org/10.5281/zenodo.24739838',
      url: 'https://doi.org/10.5281/zenodo.24739838',
      sortOrder: 1,
    },
    {
      id: 'pub-ieee-dt',
      title: 'Digital Twin-Enabled Self-Healing Web Application',
      publisher: 'IEEE',
      year: '2026',
      state: 'Approved & Published',
      role: 'Co-author (team paper)',
      abstractSummary: 'Co-authored research on AI-driven self-healing architectures and Digital Twin frameworks for resilient, scalable web systems.',
      sortOrder: 2,
    },
  ],
};

describe('Phase 2 Public Portfolio UI Pages', () => {
  beforeEach(() => {
    clearPortfolioCache();
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(confirmedSummary),
        })
      )
    );
  });

  it('renders AboutPage with verified operator name, resume link, and research publications', async () => {
    const { container } = render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /about me/i })).toBeInTheDocument();
      expect(screen.getByText('Girish Gowda H R')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /resume/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 2, name: /research & publications/i })).toBeInTheDocument();
      expect(
        screen.getByRole('heading', {
          level: 3,
          name: /ForestGuard AI: A Dual-Model Wildfire and Smoke Detection System Using MobileNetV2 and YOLO11n/i,
        })
      ).toBeInTheDocument();
      expect(
        screen.getByText(/Journal of International Research for Engineering & Management \(JOIREM\)/i)
      ).toBeInTheDocument();
      expect(screen.getByText(/Girish Gowda H R, Pruthvi S, Dr\. Divya T L/i)).toBeInTheDocument();
      expect(screen.getByText(/Vol\. 04/i)).toBeInTheDocument();
      expect(screen.getByText(/Issue 12/i)).toBeInTheDocument();
      expect(screen.getByText(/November 2026/i)).toBeInTheDocument();
      expect(screen.getByText(/ISSN \(Online\): 3107-6696/i)).toBeInTheDocument();

      const doiLink = screen.getByRole('link', { name: /10\.5281\/zenodo\.24739838/i });
      expect(doiLink).toHaveAttribute('href', 'https://doi.org/10.5281/zenodo.24739838');
      expect(doiLink).toHaveAttribute('target', '_blank');

      const viewPublicationBtn = screen.getByRole('link', { name: /view publication.*ForestGuard AI/i });
      expect(viewPublicationBtn).toHaveAttribute('href', 'https://doi.org/10.5281/zenodo.24739838');
      expect(viewPublicationBtn).toHaveAttribute('target', '_blank');

      expect(screen.queryByRole('link', { name: /read pdf/i })).not.toBeInTheDocument();
      expect(screen.getByText(/Digital Twin-Enabled Self-Healing Web Application/i)).toBeInTheDocument();
      expect(screen.getByText(/Certified Fitness Trainer/i)).toBeInTheDocument();
    });

    const results = await axe.run(container);
    const criticalViolations = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );
    expect(criticalViolations).toHaveLength(0);
  });

  it('renders SkillsPage with confirmed categories and competencies', async () => {
    render(
      <MemoryRouter>
        <SkillsPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /skills & competencies/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 2, name: 'Programming Languages' })).toBeInTheDocument();
      expect(screen.getByText(/Java \(OOP, Collections/i)).toBeInTheDocument();
      expect(screen.getByText('Python')).toBeInTheDocument();
    });
  });

  it('renders ProjectsPage with screenshots, GitHub/Live Demo links, and category filtering', async () => {
    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /featured projects/i })).toBeInTheDocument();
      expect(screen.getByText('RentLoop – Real-Time Peer-to-Peer Rental Marketplace')).toBeInTheDocument();
      expect(screen.getByText('Personal Engineering Portfolio')).toBeInTheDocument();
      const liveDemoLink = screen.getByRole('link', { name: /Open Live Demo for RentLoop/i });
      expect(liveDemoLink).toHaveAttribute('href', 'https://rentloop-bj3.pages.dev/');
      expect(liveDemoLink).toHaveAttribute('target', '_blank');
      const sourceLink = screen.getByRole('link', { name: /GitHub source code for RentLoop/i });
      expect(sourceLink).toHaveAttribute('href', 'https://github.com/girishgowdahr/rentloop');
      const shortenerSource = screen.getByRole('link', {
        name: /GitHub source code for Automated URL Shortener with Analytics V2/i,
      });
      expect(shortenerSource).toHaveAttribute('href', 'https://github.com/girishgowdahr/FSAD_PBL');
      expect(
        screen.queryByRole('link', { name: /Open Live Demo for Automated URL Shortener/i })
      ).not.toBeInTheDocument();
      expect(screen.getByAltText('RentLoop screenshot')).toHaveAttribute('loading', 'lazy');
      expect(screen.getByAltText('Portfolio screenshot')).toHaveAttribute('loading', 'lazy');
      expect(screen.getByText('Digital Twin-Enabled Self-Healing Web Application')).toBeInTheDocument();
      expect(screen.getByText('Population Analysis of Karnataka Districts')).toBeInTheDocument();
    });
  });

  it('renders ExperiencePage gracefully when career history is empty', async () => {
    render(
      <MemoryRouter>
        <ExperiencePage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /professional experience/i })).toBeInTheDocument();
      expect(screen.getByText(/University Hire Software Engineer Candidate/i)).toBeInTheDocument();
      expect(screen.getByText(/RV College of Engineering, Bengaluru/i)).toBeInTheDocument();
    });
  });

  it('renders EducationPage with MCA and BCA academic credentials', async () => {
    render(
      <MemoryRouter>
        <EducationPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /education & credentials/i })).toBeInTheDocument();
      expect(screen.getByText('RV College of Engineering')).toBeInTheDocument();
      expect(screen.getByText('Vidyavahini First Grade College')).toBeInTheDocument();
      expect(screen.getByText(/CGPA 8.91\/10.0/i)).toBeInTheDocument();
    });
  });

  it('ensures zero SYNTHETIC or lorem strings appear in public pages', async () => {
    const { container } = render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /about me/i })).toBeInTheDocument();
    });

    const htmlContent = container.innerHTML.toLowerCase();
    expect(htmlContent).not.toContain('synthetic');
    expect(htmlContent).not.toContain('lorem');
  });

  it('renders PrivacyNoticePage with zero-knowledge commitments and passes axe A11y', async () => {
    const { container } = render(
      <MemoryRouter>
        <PrivacyNoticePage />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1, name: /privacy notice & principles/i })).toBeInTheDocument();
    expect(screen.getByText(/zero commercial trackers/i)).toBeInTheDocument();

    const results = await axe.run(container);
    const criticalViolations = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );
    expect(criticalViolations).toHaveLength(0);
  });
});
