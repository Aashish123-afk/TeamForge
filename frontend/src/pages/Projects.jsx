import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import ProjectCard from '../components/ProjectCard';
import { Search, Plus, Filter, AlertCircle, RefreshCw } from 'lucide-react';

const DOMAINS = [
  { id: 'all', label: 'All Domains' },
  { id: 'web', label: 'Web Development' },
  { id: 'ai', label: 'AI & Machine Learning' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'systems', label: 'Systems & OS' },
  { id: 'blockchain', label: 'Blockchain' }
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('all');

  const fetchProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getProjects({
        domain: selectedDomain,
        search: search.trim()
      });
      const list = Array.isArray(data) ? data : (data && Array.isArray(data.projects) ? data.projects : []);
      setProjects(list);
    } catch (err) {
      setError(err.message || 'Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProjects();
    }, 250);

    return () => clearTimeout(timer);
  }, [selectedDomain, search]);

  return (
    <div className="main-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Explore Projects</h1>
          <p>Find university projects looking for teammates and contributors</p>
        </div>

        <Link to="/projects/create" className="btn btn-primary">
          <Plus size={18} /> Create Project
        </Link>
      </div>

      <div className="card" style={{ padding: '1.25rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
              placeholder="Search projects by title, description or keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginRight: '0.25rem' }}>
            <Filter size={14} /> Domain:
          </span>
          {DOMAINS.map((dom) => (
            <button
              key={dom.id}
              onClick={() => setSelectedDomain(dom.id)}
              className={`btn btn-sm ${selectedDomain === dom.id ? 'btn-primary' : 'btn-secondary'}`}
              style={{ borderRadius: 'var(--radius-full)' }}
            >
              {dom.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="card" style={{ backgroundColor: 'var(--danger-light)', borderColor: 'var(--danger)', color: '#991b1b', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <AlertCircle size={20} />
          <span>{error}</span>
          <button onClick={fetchProjects} className="btn btn-sm btn-secondary" style={{ marginLeft: 'auto' }}>
            <RefreshCw size={13} /> Retry
          </button>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>Loading active projects...</div>
          <p>Connecting to TeamForge C++ Crow API</p>
        </div>
      ) : projects.length > 0 ? (
        <div className="grid-projects">
          {projects.map((project) => (
            <ProjectCard key={project.project_id} project={project} />
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>No projects match your filter</h3>
          <p style={{ maxWidth: '400px', margin: '0 auto 1.5rem' }}>
            Try broadening your search term or select another technical domain.
          </p>
          <button
            onClick={() => { setSelectedDomain('all'); setSearch(''); }}
            className="btn btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
