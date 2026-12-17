import React, { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '../design-system/layouts/AppLayout';
import { LobbyPage } from '../modules/lobby/LobbyPage';

const AboutPage = lazy(() =>
  import('../modules/about/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const SkillsPage = lazy(() =>
  import('../modules/skills/SkillsPage').then((m) => ({ default: m.SkillsPage }))
);
const ProjectsPage = lazy(() =>
  import('../modules/projects/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const EducationPage = lazy(() =>
  import('../modules/education/EducationPage').then((m) => ({ default: m.EducationPage }))
);
const ExperiencePage = lazy(() =>
  import('../modules/experience/ExperiencePage').then((m) => ({ default: m.ExperiencePage }))
);
const PrivacyNoticePage = lazy(() =>
  import('../modules/privacy/PrivacyNoticePage').then((m) => ({
    default: m.PrivacyNoticePage,
  }))
);
const NotFoundPage = lazy(() =>
  import('../modules/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const EnclaveLoginRoute = import.meta.env.VITE_API_BASE_URL
  ? lazy(() => {
      if (!(import.meta.env.VITE_API_BASE_URL || '').trim()) {
        return import('../modules/NotFoundPage').then((m) => ({ default: m.NotFoundPage }));
      }
      return Promise.all([
        import('../core/auth/AuthContext'),
        import('../modules/admin/LoginPage'),
      ]).then(([authMod, loginMod]) => ({
        default: () => (
          <authMod.AuthProvider>
            <loginMod.LoginPage />
          </authMod.AuthProvider>
        ),
      }));
    })
  : NotFoundPage;

const EnclaveDashboardRoute = import.meta.env.VITE_API_BASE_URL
  ? lazy(() => {
      if (!(import.meta.env.VITE_API_BASE_URL || '').trim()) {
        return import('../modules/NotFoundPage').then((m) => ({ default: m.NotFoundPage }));
      }
      return Promise.all([
        import('../core/auth/AuthContext'),
        import('./guards/AuthGuard'),
        import('../modules/admin/DashboardPage'),
      ]).then(([authMod, guardMod, dashMod]) => ({
        default: () => (
          <authMod.AuthProvider>
            <guardMod.AuthGuard>
              <dashMod.DashboardPage />
            </guardMod.AuthGuard>
          </authMod.AuthProvider>
        ),
      }));
    })
  : NotFoundPage;

const PageLoader: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-secondary)',
      fontSize: '0.9rem',
    }}
  >
    Loading...
  </div>
);

const withSuspense = (node: React.ReactNode) => (
  <Suspense fallback={<PageLoader />}>{node}</Suspense>
);

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <AppLayout />,
      children: [
        { index: true, element: <LobbyPage /> },
        { path: 'about', element: withSuspense(<AboutPage />) },
        { path: 'skills', element: withSuspense(<SkillsPage />) },
        { path: 'projects', element: withSuspense(<ProjectsPage />) },
        { path: 'education', element: withSuspense(<EducationPage />) },
        { path: 'experience', element: withSuspense(<ExperiencePage />) },
        { path: 'privacy', element: withSuspense(<PrivacyNoticePage />) },
        { path: 'dashboard/login', element: withSuspense(<EnclaveLoginRoute />) },
        { path: 'dashboard', element: withSuspense(<EnclaveDashboardRoute />) },
        { path: '*', element: withSuspense(<NotFoundPage />) },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
);
