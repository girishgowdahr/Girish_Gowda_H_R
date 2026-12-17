import React from 'react';
import { Calendar, ExternalLink, FileText, Hash, Users } from 'lucide-react';
import { PublicPublication } from '../../core/api/types';

export interface PublicationCardProps {
  publication: PublicPublication;
}

/**
 * Reusable academic publication card aligned with the portfolio's
 * Midnight Navy card language, spacing, and typography.
 */
export const PublicationCard: React.FC<PublicationCardProps> = ({ publication }) => {
  const resolvedDoiUrl =
    publication.doiUrl ||
    (publication.doi ? `https://doi.org/${publication.doi}` : undefined);
  const resolvedViewUrl = publication.url || resolvedDoiUrl;
  const venueLabel = publication.journal || publication.conference;
  const dateBadgeText = `${publication.publisher} (${publication.year})`;

  const metadataItems: string[] = [];
  if (publication.volume) metadataItems.push(`Vol. ${publication.volume}`);
  if (publication.issue) metadataItems.push(`Issue ${publication.issue}`);
  if (publication.publicationDate) metadataItems.push(publication.publicationDate);
  if (publication.issn) metadataItems.push(`ISSN (Online): ${publication.issn}`);

  return (
    <article style={cardStyles} aria-label={publication.title}>
      <div style={cardBodyStyles}>
        <div style={headerRowStyles}>
          <h3 style={titleStyles}>{publication.title}</h3>
          <span style={badgeStyles}>{dateBadgeText}</span>
        </div>

        {venueLabel && <p style={journalStyles}>{venueLabel}</p>}

        {publication.authors && publication.authors.length > 0 ? (
          <p style={authorsStyles}>
            <Users size={14} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
            <span>
              <strong style={labelStrongStyles}>Authors:</strong>{' '}
              {publication.authors.join(', ')}
            </span>
          </p>
        ) : (
          (publication.role || publication.state) && (
            <p style={metaSubtitleStyles}>
              {[publication.role, publication.state].filter(Boolean).join(' • ')}
            </p>
          )
        )}

        {metadataItems.length > 0 && (
          <div style={metaPillsRowStyles} aria-label="Publication bibliographic metadata">
            {metadataItems.map((item) => (
              <span key={item} style={metaPillStyles}>
                {item.startsWith('November') || item.includes('202') ? (
                  <Calendar size={12} color="var(--accent-cyan)" aria-hidden="true" />
                ) : null}
                <span>{item}</span>
              </span>
            ))}
          </div>
        )}

        {publication.abstractSummary && (
          <p style={abstractStyles}>{publication.abstractSummary}</p>
        )}

        {publication.doi && resolvedDoiUrl && (
          <p style={doiRowStyles}>
            <Hash size={13} color="var(--accent-cyan)" aria-hidden="true" />
            <span style={doiLabelStyles}>DOI:</span>
            <a
              href={resolvedDoiUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={doiLinkStyles}
              aria-label={`DOI ${publication.doi} for ${publication.title}`}
            >
              <code>{publication.doi}</code>
            </a>
          </p>
        )}
      </div>

      {(resolvedViewUrl || publication.pdfUrl) && (
        <div style={actionsRowStyles}>
          {resolvedViewUrl && (
            <a
              href={resolvedViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={primaryActionButtonStyles}
              aria-label={`View publication ${publication.title}`}
            >
              <span>View Publication</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}

          {publication.pdfUrl && (
            <a
              href={publication.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={secondaryActionButtonStyles}
              aria-label={`Read PDF for ${publication.title}`}
            >
              <FileText size={14} aria-hidden="true" />
              <span>Read PDF</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
};

const cardStyles: React.CSSProperties = {
  backgroundColor: 'var(--bg-secondary)',
  border: '1px solid var(--border-subtle)',
  borderRadius: '8px',
  padding: '1.35rem',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: '1rem',
};

const cardBodyStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.65rem',
};

const headerRowStyles: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  flexWrap: 'wrap',
  gap: '0.6rem',
};

const titleStyles: React.CSSProperties = {
  fontSize: '1.05rem',
  fontWeight: 700,
  color: 'var(--text-primary)',
  lineHeight: 1.4,
  margin: 0,
  flex: '1 1 220px',
};

const badgeStyles: React.CSSProperties = {
  fontSize: '0.75rem',
  fontWeight: 600,
  color: 'var(--accent-cyan)',
  backgroundColor: 'var(--accent-cyan-dim)',
  padding: '0.2rem 0.55rem',
  borderRadius: '4px',
  border: '1px solid rgba(165, 180, 252, 0.25)',
  whiteSpace: 'nowrap',
};

const journalStyles: React.CSSProperties = {
  fontSize: '0.9rem',
  fontWeight: 600,
  color: 'var(--text-secondary)',
  lineHeight: 1.5,
  margin: 0,
};

const authorsStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.45rem',
  fontSize: '0.875rem',
  color: 'var(--text-secondary)',
  lineHeight: 1.5,
  margin: 0,
};

const labelStrongStyles: React.CSSProperties = {
  color: 'var(--text-primary)',
  fontWeight: 600,
};

const metaSubtitleStyles: React.CSSProperties = {
  fontSize: '0.85rem',
  color: 'var(--text-secondary)',
  margin: 0,
};

const metaPillsRowStyles: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.45rem',
  marginTop: '0.15rem',
};

const metaPillStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  fontSize: '0.78rem',
  fontWeight: 500,
  color: 'var(--text-secondary)',
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: '4px',
  padding: '0.2rem 0.55rem',
};

const abstractStyles: React.CSSProperties = {
  fontSize: '0.9rem',
  lineHeight: 1.6,
  color: 'var(--text-secondary)',
  margin: 0,
};

const doiRowStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '0.35rem',
  fontSize: '0.82rem',
  color: 'var(--text-secondary)',
  margin: '0.15rem 0 0',
};

const doiLabelStyles: React.CSSProperties = {
  fontWeight: 600,
  color: 'var(--text-primary)',
};

const doiLinkStyles: React.CSSProperties = {
  color: 'var(--accent-cyan)',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
  fontFamily: 'monospace',
  wordBreak: 'break-all',
};

const actionsRowStyles: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0.75rem',
  paddingTop: '0.65rem',
  borderTop: '1px solid var(--border-subtle)',
};

const primaryActionButtonStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.45rem',
  padding: '0.5rem 0.95rem',
  backgroundColor: 'var(--accent-cyan)',
  color: 'var(--text-on-accent)',
  fontWeight: 700,
  fontSize: '0.85rem',
  borderRadius: '6px',
  textDecoration: 'none',
  transition: 'transform var(--transition-fast), opacity var(--transition-fast)',
};

const secondaryActionButtonStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.45rem',
  padding: '0.5rem 0.95rem',
  backgroundColor: 'transparent',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
  fontWeight: 600,
  fontSize: '0.85rem',
  borderRadius: '6px',
  textDecoration: 'none',
};
