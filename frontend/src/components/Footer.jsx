import React from 'react';
import { ShieldCheck, Database, Cpu, Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#ffffff',
      borderTop: '1px solid var(--border)',
      padding: '2.5rem 1.5rem',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}>
          <div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Team<span style={{ color: 'var(--primary)' }}>Forge</span>
            </div>
            <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
              University Student Collaboration & Full-Stack Teammate Matching Platform.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span className="badge badge-neutral" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Terminal size={13} /> C++20 Crow Engine
            </span>
            <span className="badge badge-neutral" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Database size={13} /> MySQL 8.0 ACID
            </span>
            <span className="badge badge-neutral" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Cpu size={13} /> OS Scheduler & WFG
            </span>
            <span className="badge badge-neutral" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <ShieldCheck size={13} /> PBKDF2 (600k iter)
            </span>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          fontSize: '0.8rem',
          color: 'var(--text-light)'
        }}>
          <div>&copy; 2026 TeamForge. Built for Computer Science & Engineering students.</div>
          <div>All algorithms & database concurrency controls verified for academic demonstration.</div>
        </div>
      </div>
    </footer>
  );
}
