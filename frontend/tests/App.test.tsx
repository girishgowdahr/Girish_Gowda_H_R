import { describe, it, expect, beforeEach, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from '../src/app/App';
import { router } from '../src/app/router';
import { clearPortfolioCache } from '../src/core/api/portfolioApi';
import publicContentJson from '../public/public-content.json';
import indexHtmlRaw from '../index.html?raw';
import robotsTxtRaw from '../public/robots.txt?raw';
import sitemapXmlRaw from '../public/sitemap.xml?raw';
import headersRaw from '../public/_headers?raw';
import axe from 'axe-core';

describe('Frontend Skeleton, Content Sync, SEO & Theme Accessibility', () => {
  beforeEach(() => {
    clearPortfolioCache();
    localStorage.clear();
    document.documentElement.setAttribute('data-theme', 'dark');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation((url: string) => {
        if (String(url).includes('public-content.json')) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve(publicContentJson),
          });
        }
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ configured: false, authenticated: false }),
        });
      })
    );
  });

  it('renders skip link, main navigation landmark, mobile menu toggle, and theme switcher', async () => {
    render(<App />);

    const skipLink = screen.getByRole('link', { name: /skip to main content/i });
    expect(skipLink).toBeInTheDocument();
    expect(skipLink).toHaveAttribute('href', '#main-content');

    expect(screen.getByLabelText(/girish home/i)).toBeInTheDocument();

    const mainLandmark = screen.getByRole('main');
    expect(mainLandmark).toBeInTheDocument();
    expect(mainLandmark).toHaveAttribute('id', 'main-content');

    const menuButton = screen.getByRole('button', { name: /open navigation menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: /mobile navigation/i })).toBeInTheDocument();

    const themeBtn = screen.getByRole('button', { name: /switch to light theme/i });
    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(screen.getByRole('button', { name: /switch to dark theme/i })).toBeInTheDocument();

    expect(screen.queryByRole('link', { name: /access private dashboard enclave/i })).not.toBeInTheDocument();
    expect(screen.queryByText('ENCLAVE')).not.toBeInTheDocument();
  });

  it('serves 404 page on /dashboard and /dashboard/login when VITE_API_BASE_URL is empty', async () => {
    render(<App />);
    await router.navigate('/dashboard');
    expect(await screen.findByRole('heading', { name: /404 — Module Not Found/i })).toBeInTheDocument();

    await router.navigate('/dashboard/login');
    expect(await screen.findByRole('heading', { name: /404 — Module Not Found/i })).toBeInTheDocument();

    await router.navigate('/');
  });

  it('renders synced hero, Hire me bar, Back to top, projects, publications, and excludes unverified claims', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /welcome to girish/i })).toBeInTheDocument();
      expect(
        screen.getByRole('heading', {
          level: 3,
          name: /RentLoop – Real-Time Peer-to-Peer Rental Marketplace/i,
        })
      ).toBeInTheDocument();
      expect(
        screen.getByRole('heading', {
          level: 3,
          name: /Automated URL Shortener with Analytics V2/i,
        })
      ).toBeInTheDocument();
    });

    expect(screen.getByRole('complementary', { name: /quick hire actions/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Resume PDF \(Hire me bar\)/i })).toHaveAttribute(
      'href',
      '/resume/Girish_Gowda_H_R_Resume.pdf'
    );

    Object.defineProperty(window, 'scrollY', { value: 400, writable: true });
    fireEvent.scroll(window);
    expect(await screen.findByRole('button', { name: /back to top/i })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /Open RentLoop.*Live Demo/i })).toHaveAttribute(
      'href',
      'https://rentloop-bj3.pages.dev/'
    );
    expect(screen.getByRole('link', { name: /GitHub Source for RentLoop/i })).toHaveAttribute(
      'href',
      'https://github.com/girishgowdahr/rentloop'
    );
    expect(
      screen.getByRole('link', { name: /GitHub Source for Automated URL Shortener with Analytics V2/i })
    ).toHaveAttribute('href', 'https://github.com/girishgowdahr/FSAD_PBL');
    expect(
      screen.getByRole('link', { name: /Open Automated URL Shortener.*Live Demo/i })
    ).toHaveAttribute('href', 'https://url-shortener-girish.pages.dev/');

    expect(screen.getByRole('heading', { level: 2, name: /research & publications/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /ForestGuard AI: A Dual-Model Wildfire and Smoke Detection System Using MobileNetV2 and YOLO11n/i,
      })
    ).toBeInTheDocument();

    expect(screen.queryByText(/Full SDLC Ownership/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/WCAG 2\.2 AAA Compliant/i)).not.toBeInTheDocument();
  });

  it('configures girishgowdahr.is-a.dev across canonical, OG image, JSON-LD Person schema, robots, and sitemap', () => {
    expect(indexHtmlRaw).toContain('<link rel="canonical" href="https://girishgowdahr.is-a.dev/" />');
    expect(indexHtmlRaw).toContain('<meta property="og:url" content="https://girishgowdahr.is-a.dev/" />');
    expect(indexHtmlRaw).toContain('<meta property="og:image" content="https://girishgowdahr.is-a.dev/assets/og-image.png" />');
    expect(indexHtmlRaw).toContain('<meta property="og:image:width" content="1200" />');
    expect(indexHtmlRaw).toContain('<meta property="og:image:height" content="630" />');
    expect(indexHtmlRaw).toContain('"@type": "Person"');
    expect(indexHtmlRaw).toContain('"url": "https://girishgowdahr.is-a.dev/"');
    expect(indexHtmlRaw).toContain('"email": "girishgowda0428@gmail.com"');
    expect(indexHtmlRaw).not.toContain('mailto:girishgowda');
    expect(indexHtmlRaw).not.toContain('frame-ancestors');
    expect(headersRaw).toContain('X-Frame-Options: DENY');
    expect(headersRaw).toContain("Content-Security-Policy: frame-ancestors 'none'");
    expect(headersRaw).toContain('X-Content-Type-Options: nosniff');
    expect(headersRaw).toContain('Referrer-Policy: strict-origin-when-cross-origin');
    expect(robotsTxtRaw).toContain('Sitemap: https://girishgowdahr.is-a.dev/sitemap.xml');
    expect(sitemapXmlRaw).toContain('<loc>https://girishgowdahr.is-a.dev/</loc>');
    expect(sitemapXmlRaw).not.toContain('github.io');
  });

  it('satisfies axe accessibility rule checks in both Dark and Light themes', async () => {
    const { container } = render(<App />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /welcome to girish/i })).toBeInTheDocument();
    });

    const darkResults = await axe.run(container);
    const darkViolations = darkResults.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );
    expect(darkViolations).toHaveLength(0);

    fireEvent.click(screen.getByRole('button', { name: /switch to light theme/i }));
    const lightResults = await axe.run(container);
    const lightViolations = lightResults.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );
    expect(lightViolations).toHaveLength(0);
  });
});
