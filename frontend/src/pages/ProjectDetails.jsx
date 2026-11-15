import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import Modal from '../components/Modal';
import { 
  Users, 
  UserCheck, 
  Calendar, 
  Send, 
  ArrowLeft, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  FolderGit2,
  Settings
} from 'lucide-react';

export default function ProjectDetails() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applyMessage, setApplyMessage] = useState('');
  const [applying, setApplying] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [projData, membersData] = await Promise.all([
        api.getProject(id),
        api.getProjectMembers(id).catch(() => [])
      ]);
      setProject(projData);
      setMembers(Array.isArray(membersData) ? membersData : []);
    } catch (err) {
      setError(err.message || 'Failed to load project details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to apply to this project');
      navigate('/login');
      return;
    }

    setApplying(true);
    try {
      await api.applyToProject(id, applyMessage);
      toast.success('Application submitted successfully!');
      setIsApplyModalOpen(false);
      setApplyMessage('');
      loadData();
    } catch (err) {
      toast.error(err.message || 'Failed to submit application');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="main-content" style={{ textAlign: 'center', padding: '5rem 0' }}>
        <h2>Loading project details...</h2>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="main-content">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <ShieldAlert size={40} color="var(--danger)" style={{ marginBottom: '1rem' }} />
          <h2>Project Not Found</h2>
          <p>{error || 'The requested project could not be found or has been removed.'}</p>
          <Link to="/projects" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
            <ArrowLeft size={16} /> Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const isOwner = user && String(user.user_id) === String(project.creator_id);
  const isMember = user && members.some((m) => String(m.user_id) === String(user.user_id));
  const isFull = members.length >= project.max_members || project.current_members >= project.max_members;

  return (
    <div className="main-content">
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/projects" className="btn btn-secondary btn-sm">
          <ArrowLeft size={15} /> Back to Projects
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div>
          <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              <span className="badge badge-primary">{project.domain || 'General'}</span>
              <span className={`badge ${isFull ? 'badge-danger' : project.status === 'in_progress' ? 'badge-warning' : 'badge-success'}`}>
                {isFull ? 'Team Full' : project.status || 'recruiting'}
              </span>
            </div>

            <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{project.title}</h1>

            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <UserCheck size={16} /> Created by <strong>{project.creator_name || 'Student'}</strong>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calendar size={16} /> {project.created_at ? new Date(project.created_at).toLocaleDateString() : 'Active'}
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>About the Project</h3>
              <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.7, color: 'var(--text-main)', fontSize: '0.95rem' }}>
                {project.description}
              </p>
            </div>

            {Array.isArray(project.required_skills) && project.required_skills.length > 0 && (
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.25rem', marginTop: '1.25rem' }}>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.65rem' }}>Required Skills & Tech Stack</h3>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {project.required_skills.map((skill, idx) => (
                    <span key={idx} className="badge badge-accent" style={{ fontSize: '0.8rem', padding: '0.3rem 0.7rem' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>Team Members</h3>
                <p style={{ fontSize: '0.85rem' }}>Current roster of accepted collaborators</p>
              </div>
              <span className="badge badge-neutral" style={{ fontSize: '0.85rem' }}>
                {members.length} / {project.max_members} Spots
              </span>
            </div>

            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Member</th>
                    <th>Role</th>
                    <th>DSA Level</th>
                    <th>Experience</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => (
                    <tr key={m.user_id}>
                      <td>
                        <Link to={`/profile/${m.user_id}`} style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                          {m.name || 'Student'}
                        </Link>
                        {String(m.user_id) === String(project.creator_id) && (
                          <span className="badge badge-primary" style={{ marginLeft: '0.5rem', fontSize: '0.65rem' }}>
                            Lead
                          </span>
                        )}
                      </td>
                      <td>
                        <span className="badge badge-neutral">{m.member_role || 'Developer'}</span>
                      </td>
                      <td>
                        <span className="badge badge-accent">{m.dsa_experience || 'Intermediate'}</span>
                      </td>
                      <td>
                        {m.exp_yrs || 0} years
                      </td>
                    </tr>
                  ))}
                  {members.length === 0 && (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                        No members found in this roster yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div>
          <div className="card" style={{ padding: '1.75rem', position: 'sticky', top: '5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Project Status</h3>

            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem', fontWeight: 600 }}>
                <span>Capacity</span>
                <span>{members.length || project.current_members || 1} / {project.max_members}</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'var(--bg-alt)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                <div style={{
                  width: `${Math.min(100, Math.round(((members.length || project.current_members || 1) / project.max_members) * 100))}%`,
                  height: '100%',
                  background: isFull ? 'var(--danger)' : 'var(--primary)'
                }} />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {isOwner ? (
                <Link to="/my-projects" className="btn btn-primary" style={{ width: '100%' }}>
                  <Settings size={16} /> Manage Incoming Applications
                </Link>
              ) : isMember ? (
                <div className="card" style={{ backgroundColor: 'var(--success-light)', border: 'none', textAlign: 'center', padding: '1rem', color: '#065f46' }}>
                  <CheckCircle2 size={24} style={{ margin: '0 auto 0.5rem' }} />
                  <div style={{ fontWeight: 700 }}>You are in this project!</div>
                  <div style={{ fontSize: '0.8rem' }}>Check your roster and collaborate.</div>
                </div>
              ) : isFull ? (
                <button className="btn btn-secondary" disabled style={{ width: '100%' }}>
                  Project Full (Max Capacity Reached)
                </button>
              ) : (
                <button
                  onClick={() => setIsApplyModalOpen(true)}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  <Send size={18} /> Apply to Join Team
                </button>
              )}
            </div>

            <div style={{ borderTop: '1px solid var(--border)', marginTop: '1.5rem', paddingTop: '1.25rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <div><strong>Concurrency Protection:</strong> Application acceptance uses ACID row-level locking on MySQL 8.0 to guarantee capacity bounds.</div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title={`Apply to "${project.title}"`}
      >
        <form onSubmit={handleApply}>
          <p style={{ fontSize: '0.875rem', marginBottom: '1.25rem' }}>
            Introduce yourself to the project creator. Share why you are interested, what skills you bring, and your availability.
          </p>

          <div className="form-group">
            <label className="form-label">Application Message / Pitch</label>
            <textarea
              className="form-textarea"
              placeholder="Hi, I would love to contribute to this project. I have experience with C++, React, and database systems..."
              value={applyMessage}
              onChange={(e) => setApplyMessage(e.target.value)}
              required
              rows={4}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsApplyModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={applying}
            >
              {applying ? 'Submitting...' : 'Send Application'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
