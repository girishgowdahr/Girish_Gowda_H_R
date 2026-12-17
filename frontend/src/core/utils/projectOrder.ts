import type { PublicProject } from '../api/types';

export const hasLiveDemo = (project: PublicProject): boolean =>
  Boolean(project.liveUrl || project.demoUrl);

/** Projects with a working live demo first, then by sortOrder. */
export const sortLiveFirst = (projects: PublicProject[]): PublicProject[] =>
  [...projects].sort(
    (a, b) => Number(hasLiveDemo(b)) - Number(hasLiveDemo(a)) || a.sortOrder - b.sortOrder
  );
