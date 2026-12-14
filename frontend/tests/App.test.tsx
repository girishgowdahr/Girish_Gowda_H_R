import { describe, it, expect, beforeEach, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from '../src/app/App';
import { clearPortfolioCache } from '../src/core/api/portfolioApi';
import publicContentJson from '../public/public-content.json';
import axe from 'axe-core';

describe('Frontend Skeleton, Content Sync & Responsive Nav', () => {
  beforeEach(() => {
    clearPortfolioCache();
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

  it('renders skip link, main navigation landmark, and mobile menu toggle', async () => {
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
  });

  it('renders synced hero, projects (RentLoop + URL Shortener), publications, and excludes unverified claims', async () => {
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
      screen.queryByRole('link', { name: /Open Automated URL Shortener.*Live Demo/i })
    ).not.toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 2, name: /research & publications/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /ForestGuard AI: A Dual-Model Wildfire and Smoke Detection System Using MobileNetV2 and YOLO11n/i,
      })
    ).toBeInTheDocument();

    expect(screen.queryByText(/Full SDLC Ownership/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/WCAG 2\.2 AAA Compliant/i)).not.toBeInTheDocument();

    expect(screen.getByRole('link', { name: /^projects$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^skills$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^about$/i })).toBeInTheDocument();
  });

  it('satisfies basic axe accessibility rule checks', async () => {
    const { container } = render(<App />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /welcome to girish/i })).toBeInTheDocument();
    });
    const results = await axe.run(container);

    const violations = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );
    expect(violations).toHaveLength(0);
  });
});
