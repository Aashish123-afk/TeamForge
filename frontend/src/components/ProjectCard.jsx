import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Tag, ArrowRight, UserCheck } from 'lucide-react';

const getDomainBadge = (dom = '') => {
  const d = (dom || '').toLowerCase();
  if (d.includes('web')) return 'badge-primary';
  if (d.includes('ai') || d.includes('machine') || d.includes('ml')) return 'badge-accent';
  if (d.includes('mobile') || d.includes('android') || d.includes('ios')) return 'badge-success';
  if (d.includes('cloud') || d.includes('devops')) return 'badge-warning';
  if (d.includes('cyber') || d.includes('security')) return 'badge-danger';
  if (d.includes('system') || d.includes('os')) return 'badge-neutral';
  return 'badge-primary';
};

export default function ProjectCard({ project }) {
  const {
    project_id,
    id,
    title,
    description,
    domain,
    status,
    max_members = 4,
    current_members = 1,
    creator_name,
    created_at
  } = project;

  const resolvedId = project_id || id;
  const isFull = current_members >= max_members;
  const badgeClass = getDomainBadge(domain);

  const percentFull = Math.min(100, Math.round((current_members / max_members) * 100));

  return (
    <div className="card card-interactive" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
        <span className={`badge ${badgeClass}`}>
          {domain || 'General'}
        </span>
        <span className={`badge ${isFull ? 'badge-danger' : status === 'in_progress' ? 'badge-warning' : 'badge-success'}`}>
          {isFull ? 'Team Full' : status === 'in_progress' ? 'In Progress' : 'Recruiting'}
        </span>
      </div>

      <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', lineHeight: 1.3 }}>
        <Link to={`/projects/${resolvedId}`} style={{ color: 'inherit' }}>
          {title}
        </Link>
      </h3>

      <p style={{
        fontSize: '0.875rem',
        marginBottom: '1.25rem',
        flex: 1,
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        color: 'var(--text-muted)'
      }}>
        {description}
      </p>

      <div style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-muted)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Users size={13} /> Team Capacity
          </span>
          <span>{current_members} / {max_members} spots filled</span>
        </div>
        <div style={{
          width: '100%',
          height: '6px',
          backgroundColor: 'var(--bg-alt)',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${percentFull}%`,
            height: '100%',
            backgroundColor: isFull ? 'var(--danger)' : percentFull > 60 ? 'var(--warning)' : 'var(--primary)',
            transition: 'width 0.3s ease'
          }} />
        </div>
      </div>

      <div style={{
        borderTop: '1px solid var(--border)',
        paddingTop: '0.875rem',
        marginTop: 'auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <UserCheck size={14} />
          <span>Led by <strong>{creator_name || 'Student'}</strong></span>
        </div>

        <Link
          to={`/projects/${resolvedId}`}
          className="btn btn-secondary btn-sm"
          style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
        >
          View <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
