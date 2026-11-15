import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { 
  FolderPlus, 
  Users, 
  Check, 
  X, 
  ExternalLink, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Inbox
} from 'lucide-react';

export default function MyProjects() {
  const { user } = useAuth();
  const toast = useToast();

  const [projects, setProjects] = useState([]);
  const [applicationsMap, setApplicationsMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const allProjects = await api.getProjects();
      const myProjs = Array.isArray(allProjects)
        ? allProjects.filter((p) => String(p.creator_id) === String(user?.user_id))
        : [];

      setProjects(myProjs);

      const appsMap = {};
      await Promise.all(
        myProjs.map(async (p) => {
          const pid = p.project_id || p.id;
          try {
            const apps = await api.getProjectApplications(pid);
            appsMap[pid] = Array.isArray(apps) ? apps : [];
          } catch (e) {
            console.warn(`Could not load apps for project ${pid}:`, e);
            appsMap[pid] = [];
          }
        })
      );
      setApplicationsMap(appsMap);
    } catch (err) {
      toast.error(err.message || 'Failed to load your projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.user_id) {
      loadData();
    }
  }, [user]);

  const handleAccept = async (appId) => {
    setProcessingId(appId);
    try {
      await api.acceptApplication(appId);
      toast.success('Application accepted! Applicant has been added to team members.');
      await loadData();
    } catch (err) {
      toast.error(err.message || 'Failed to accept application');
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (appId) => {
    setProcessingId(appId);
    try {
      await api.rejectApplication(appId);
      toast.info('Application rejected');
      await loadData();
    } catch (err) {
      toast.error(err.message || 'Failed to reject application');
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="main-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>My Created Projects</h1>
          <p>Manage project rosters and review applicant requests</p>
        </div>

        <Link to="/projects/create" className="btn btn-primary">
          <FolderPlus size={18} /> Create Another Project
        </Link>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          Loading your projects and applicant queues...
        </div>
      ) : projects.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
          <Inbox size={48} color="var(--text-light)" style={{ marginBottom: '1rem' }} />
          <h3>You haven't created any projects yet</h3>
          <p style={{ maxWidth: '420px', margin: '0 auto 1.5rem' }}>
            Start a project today to recruit fellow university students for hackathons, research, or course capstones.
          </p>
          <Link to="/projects/create" className="btn btn-primary">
            Create Your First Project
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {projects.map((project) => {
            const apps = applicationsMap[project.project_id] || [];
            const pendingApps = apps.filter((a) => a.status === 'pending');

            return (
              <div key={project.project_id} className="card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div>
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <span className="badge badge-primary">{project.domain || 'General'}</span>
                      <span className="badge badge-neutral">
                        Capacity: {project.current_members} / {project.max_members}
                      </span>
                    </div>
                    <h2 style={{ fontSize: '1.4rem' }}>{project.title}</h2>
                  </div>

                  <Link to={`/projects/${project.project_id}`} className="btn btn-secondary btn-sm">
                    View Project Page <ExternalLink size={14} />
                  </Link>
                </div>

                <div style={{ marginTop: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.1rem' }}>Incoming Applications</h3>
                    <span className={`badge ${pendingApps.length > 0 ? 'badge-accent' : 'badge-neutral'}`}>
                      {pendingApps.length} Pending
                    </span>
                  </div>

                  {apps.length === 0 ? (
                    <div style={{
                      background: 'var(--bg-alt)',
                      padding: '1.25rem',
                      borderRadius: 'var(--radius-md)',
                      textAlign: 'center',
                      color: 'var(--text-muted)',
                      fontSize: '0.875rem'
                    }}>
                      No student applications submitted for this project yet.
                    </div>
                  ) : (
                    <div className="table-container">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Applicant</th>
                            <th>Pitch / Note</th>
                            <th>DSA Level</th>
                            <th>Compatibility %</th>
                            <th>Aged Priority</th>
                            <th>Lease / Expiry (72h)</th>
                            <th>Status</th>
                            <th style={{ textAlign: 'right' }}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {apps.map((app) => {
                            const compScore = app.compatibility_score ?? app.priority_score ?? 70;
                            const agedScore = app.aged_priority_score ?? compScore;
                            const hoursLeft = typeof app.hours_remaining === 'number' ? Math.round(app.hours_remaining) : 72;
                            const isExpired = app.is_expired || (hoursLeft <= 0 && app.status === 'pending');

                            return (
                              <tr key={app.application_id || app.id}>
                                <td>
                                  <Link to={`/profile/${app.user_id}`} style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                                    {app.applicant_name || app.name || `Student #${app.user_id}`}
                                  </Link>
                                </td>
                                <td style={{ maxWidth: '240px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                  {app.message || '(No pitch provided)'}
                                </td>
                                <td>
                                  <span className="badge badge-accent">
                                    {app.dsa_experience || 'Intermediate'}
                                  </span>
                                </td>
                                <td>
                                  <span className={`badge ${
                                    compScore >= 80 ? 'badge-success' : compScore >= 60 ? 'badge-primary' : 'badge-warning'
                                  }`} style={{ fontWeight: 700 }}>
                                    {compScore}% Match
                                  </span>
                                </td>
                                <td>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                    <span style={{ fontWeight: 800, color: 'var(--accent)' }}>
                                      {agedScore}
                                    </span>
                                    {agedScore > compScore && (
                                      <span style={{ fontSize: '0.65rem', color: 'var(--success)', fontWeight: 700 }} title="Boosted by waiting time">
                                        (+{agedScore - compScore} Aged)
                                      </span>
                                    )}
                                  </div>
                                </td>
                                <td>
                                  {app.status === 'pending' ? (
                                    isExpired ? (
                                      <span className="badge badge-danger" title="72h lease expired without review">
                                        Expired
                                      </span>
                                    ) : (
                                      <span className="badge badge-neutral" style={{ fontSize: '0.75rem' }}>
                                        <Clock size={12} style={{ marginRight: '0.2rem' }} />
                                        {hoursLeft}h left
                                      </span>
                                    )
                                  ) : (
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>—</span>
                                  )}
                                </td>
                                <td>
                                  <span className={`badge ${
                                    app.status === 'accepted' ? 'badge-success' :
                                    app.status === 'rejected' ? 'badge-danger' :
                                    isExpired ? 'badge-danger' :
                                    'badge-warning'
                                  }`}>
                                    {isExpired && app.status === 'pending' ? 'Expired' : app.status}
                                  </span>
                                </td>
                                <td style={{ textAlign: 'right' }}>
                                  {app.status === 'pending' && !isExpired ? (
                                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                      <button
                                        onClick={() => handleAccept(app.application_id || app.id)}
                                        disabled={processingId === (app.application_id || app.id) || project.current_members >= project.max_members}
                                        className="btn btn-success btn-sm"
                                        title="Accept applicant"
                                      >
                                        <Check size={14} /> Accept
                                      </button>
                                      <button
                                        onClick={() => handleReject(app.application_id || app.id)}
                                        disabled={processingId === (app.application_id || app.id)}
                                        className="btn btn-danger btn-sm"
                                        title="Reject applicant"
                                      >
                                        <X size={14} /> Reject
                                      </button>
                                    </div>
                                  ) : app.status === 'accepted' ? (
                                    <span style={{ fontSize: '0.8rem', color: 'var(--success)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                                      <CheckCircle2 size={14} /> Accepted
                                    </span>
                                  ) : (
                                    <span style={{ fontSize: '0.8rem', color: 'var(--danger)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                                      <XCircle size={14} /> {isExpired ? 'Expired' : 'Rejected'}
                                    </span>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
