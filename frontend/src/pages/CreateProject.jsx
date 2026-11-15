import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useToast } from '../components/Toast';
import { FolderPlus, ArrowLeft, Users, Tag, FileText, CheckCircle2 } from 'lucide-react';

export default function CreateProject() {
  const [formData, setFormData] = useState({
    title: '',
    domain: 'web',
    max_members: 4,
    required_skills: '',
    description: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const toast = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'max_members' ? parseInt(value, 10) || 2 : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      toast.error('Title and description are required');
      return;
    }

    setSubmitting(true);
    try {
      const skillsArray = formData.required_skills
        ? formData.required_skills.split(',').map((s) => s.trim()).filter(Boolean)
        : [];

      const res = await api.createProject({
        title: formData.title,
        domain: formData.domain,
        max_members: formData.max_members,
        description: formData.description,
        required_skills: skillsArray
      });

      toast.success('Project created successfully! You are assigned as project owner.');
      const newId = res.project_id || res.id;
      if (newId) {
        navigate(`/projects/${newId}`);
      } else {
        navigate('/projects');
      }
    } catch (err) {
      toast.error(err.message || 'Failed to create project');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="main-content">
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/projects" className="btn btn-secondary btn-sm">
          <ArrowLeft size={15} /> Back to Projects
        </Link>
      </div>

      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <div className="card" style={{ padding: '2.5rem' }}>
          <div style={{ marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <FolderPlus size={24} color="var(--primary)" /> Create a New Project
            </h1>
            <p>Assemble your dream team of student engineers and designers</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Project Title *</label>
              <input
                type="text"
                name="title"
                className="form-input"
                placeholder="e.g. Distributed Key-Value Store in C++"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Technical Domain *</label>
                <select
                  name="domain"
                  className="form-select"
                  value={formData.domain}
                  onChange={handleChange}
                >
                  <option value="web">Web Development</option>
                  <option value="ai">AI & Machine Learning</option>
                  <option value="mobile">Mobile Applications</option>
                  <option value="cloud">Cloud & DevOps</option>
                  <option value="cybersecurity">Cybersecurity</option>
                  <option value="systems">Systems & OS</option>
                  <option value="blockchain">Blockchain & Web3</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Users size={15} /> Team Capacity (Max Members)
                </label>
                <input
                  type="number"
                  name="max_members"
                  min="2"
                  max="10"
                  className="form-input"
                  value={formData.max_members}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Tag size={15} /> Required Skills (Comma-separated)
              </label>
              <input
                type="text"
                name="required_skills"
                className="form-input"
                placeholder="e.g. C++, Multithreading, React, MySQL"
                value={formData.required_skills}
                onChange={handleChange}
              />
              <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>
                Separate required technologies with commas
              </span>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <FileText size={15} /> Detailed Description *
              </label>
              <textarea
                name="description"
                className="form-textarea"
                placeholder="Describe the project goals, architecture, timeline, and what specific roles you are looking to fill..."
                value={formData.description}
                onChange={handleChange}
                required
                rows={5}
              />
            </div>

            <div style={{
              background: 'var(--bg-alt)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem',
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              marginBottom: '1.5rem',
              border: '1px solid var(--border)'
            }}>
              <strong>Transactional Ownership:</strong> When created, you will be automatically enrolled as the project owner inside an ACID database transaction.
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <Link to="/projects" className="btn btn-secondary">
                Cancel
              </Link>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? 'Creating Project...' : 'Publish Project'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
