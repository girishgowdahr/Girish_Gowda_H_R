import React from 'react';
import { BookOpen } from 'lucide-react';
import { PublicPublication } from '../../core/api/types';
import { PublicationCard } from './PublicationCard';

export interface ResearchPublicationsSectionProps {
  publications: PublicPublication[];
}

/**
 * Dedicated Research & Publications section reusing the Verified Certifications
 * container styling, spacing, and typography.
 */
export const ResearchPublicationsSection: React.FC<ResearchPublicationsSectionProps> = ({
  publications,
}) => {
  if (publications.length === 0) {
    return null;
  }

  return (
    <section style={sectionCardStyles} aria-labelledby="pubs-heading">
      <h2 id="pubs-heading" style={sectionTitleStyles}>
        <BookOpen size={18} color="var(--accent-cyan)" aria-hidden="true" />
        <span>Research &amp; Publications</span>
      </h2>
      <div style={gridStyles}>
        {publications.map((pub) => (
          <PublicationCard key={pub.id || pub.title} publication={pub} />
        ))}
      </div>
    </section>
  );
};

const sectionCardStyles: React.CSSProperties = {
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: '12px',
  padding: '1.75rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
};

const sectionTitleStyles: React.CSSProperties = {
  fontSize: '1.25rem',
  fontWeight: 700,
  display: 'flex',
  alignItems: 'center',
  gap: '0.65rem',
  color: 'var(--text-primary)',
  borderBottom: '1px solid var(--border-subtle)',
  paddingBottom: '0.75rem',
  margin: 0,
};

const gridStyles: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
  gap: '1.25rem',
};
