import { PublicPublication } from '../api/types';

/**
 * Verified owner research publications displayed across the Main Portfolio
 * and About page. Only owner-confirmed metadata is included.
 */
export const VERIFIED_PUBLICATIONS: PublicPublication[] = [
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
    abstractSummary:
      'Co-authored research on AI-driven self-healing architectures and Digital Twin frameworks for resilient, scalable web systems.',
    sortOrder: 2,
  },
];
