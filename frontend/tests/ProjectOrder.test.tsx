import { describe, it, expect, beforeEach, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProjectsPage } from '../src/modules/projects/ProjectsPage';
import { clearPortfolioCache } from '../src/core/api/portfolioApi';
import { hasLiveDemo, sortLiveFirst } from '../src/core/utils/projectOrder';
import type { PublicProject } from '../src/core/api/types';
import content from '../public/public-content.json';

const allProjects = (content as unknown as { featuredProjects: PublicProject[] }).featuredProjects;

describe('Project ordering and Live Demos filter (real public-content.json)', () => {
  beforeEach(() => {
    clearPortfolioCache();
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(() =>
        Promise.resolve({ ok: true, json: () => Promise.resolve(content) })
      )
    );
  });

  it('lists 8 projects, with live-demo projects first', () => {
    const sorted = sortLiveFirst(allProjects);
    expect(sorted).toHaveLength(8);
    const firstNonLive = sorted.findIndex((p) => !hasLiveDemo(p));
    const liveCount = sorted.filter(hasLiveDemo).length;
    expect(firstNonLive).toBe(liveCount);
    sorted.filter(hasLiveDemo).forEach((p) => {
      expect(`${p.liveUrl || p.demoUrl}`.startsWith('https://')).toBe(true);
    });
  });

  it('shows only live-demo projects when the Live Demos chip is selected', async () => {
    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>
    );
    const chip = await screen.findByRole('button', { name: 'Live Demos' });
    fireEvent.click(chip);
    await waitFor(() => {
      const headings = screen.getAllByRole('heading', { level: 2 });
      const cardTitles = headings.filter((h) => h.id.startsWith('project-'));
      expect(cardTitles).toHaveLength(allProjects.filter(hasLiveDemo).length);
    });
    expect(screen.queryByRole('link', { name: /Open Live Demo for VigilLive/i })).not.toBeInTheDocument();
  });

  it('links the ForestGuard paper and does not show a demo button for GitHub-only projects', async () => {
    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>
    );
    const paper = await screen.findByRole('link', { name: /Research paper for ForestGuard/i });
    expect(paper).toHaveAttribute('href', 'https://doi.org/10.5281/zenodo.24739838');
    const vigil = screen.getByRole('article', { name: /VigilLive/i });
    expect(within(vigil).queryByText('Live Demo')).not.toBeInTheDocument();
    expect(within(vigil).getByText('GitHub')).toBeInTheDocument();
  });
});
