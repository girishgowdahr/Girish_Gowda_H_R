import {
  PublicPortfolioSummary,
  PublicProfile,
  PublicSkillCategory,
  PublicProject,
  PublicExperience,
  PublicEducation,
  PublicCertificate,
  PublicPublication,
  PublicModule,
} from './types';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
const STATIC_CONTENT_PATH = `${(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}/public-content.json`;

let cachedSummaryPromise: Promise<PublicPortfolioSummary> | null = null;

export function clearPortfolioCache(): void {
  cachedSummaryPromise = null;
}

async function fetchStaticContent(): Promise<PublicPortfolioSummary> {
  const res = await fetch(STATIC_CONTENT_PATH);
  if (!res.ok) {
    throw new Error(`Failed to load content from fallback: ${STATIC_CONTENT_PATH}`);
  }
  return (await res.json()) as PublicPortfolioSummary;
}

async function fetchPortfolioSummaryFresh(): Promise<PublicPortfolioSummary> {
  if (API_BASE_URL) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const response = await fetch(`${API_BASE_URL}/api/v1/public/portfolio`, {
        signal: controller.signal,
        headers: {
          Accept: 'application/json',
        },
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        return (await response.json()) as PublicPortfolioSummary;
      }
    } catch {
      // API is unreachable or timed out; fall through to static bundle fallback
    }
  }

  return fetchStaticContent();
}

export async function getPortfolioSummary(): Promise<PublicPortfolioSummary> {
  if (!cachedSummaryPromise) {
    cachedSummaryPromise = fetchPortfolioSummaryFresh().catch((err) => {
      cachedSummaryPromise = null;
      throw err;
    });
  }
  return cachedSummaryPromise;
}

export async function getProfile(): Promise<PublicProfile> {
  const summary = await getPortfolioSummary();
  return summary.profile;
}

export async function getSkills(): Promise<PublicSkillCategory[]> {
  const summary = await getPortfolioSummary();
  return summary.skillCategories;
}

export async function getProjects(): Promise<PublicProject[]> {
  const summary = await getPortfolioSummary();
  return summary.featuredProjects;
}

export async function getProjectBySlug(slug: string): Promise<PublicProject | null> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) || null;
}

export async function getExperience(): Promise<PublicExperience[]> {
  const summary = await getPortfolioSummary();
  return summary.experience;
}

export async function getEducation(): Promise<PublicEducation[]> {
  const summary = await getPortfolioSummary();
  return summary.education;
}

export async function getCertificates(): Promise<PublicCertificate[]> {
  const summary = await getPortfolioSummary();
  return summary.certificates;
}

export async function getPublications(): Promise<PublicPublication[]> {
  const summary = await getPortfolioSummary();
  return summary.publications || [];
}

export async function getPublicModules(): Promise<PublicModule[]> {
  if (API_BASE_URL) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const response = await fetch(`${API_BASE_URL}/api/v1/public/modules`, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });
      clearTimeout(timeoutId);
      if (response.ok) {
        return (await response.json()) as PublicModule[];
      }
    } catch {
      // Return standard public navigation
    }
  }

  return [
    {
      moduleId: 'lobby',
      displayName: 'Command Center Lobby',
      icon: 'Crosshair',
      navGroup: 'primary',
      sortOrder: 10,
      avatarThemeId: 'theme-cyber-neon',
      routes: [{ path: '/', label: 'Lobby', isExact: true, requiresAuth: false }],
      featureFlags: {},
    },
    {
      moduleId: 'portfolio',
      displayName: 'Engineering Portfolio',
      icon: 'Briefcase',
      navGroup: 'primary',
      sortOrder: 20,
      avatarThemeId: 'theme-cyber-neon',
      routes: [
        { path: '/about', label: 'About', isExact: true, requiresAuth: false },
        { path: '/skills', label: 'Skills', isExact: true, requiresAuth: false },
        { path: '/projects', label: 'Projects', isExact: true, requiresAuth: false },
        { path: '/education', label: 'Education', isExact: true, requiresAuth: false },
        { path: '/experience', label: 'Experience', isExact: true, requiresAuth: false },
      ],
      featureFlags: {},
    },
  ];
}
