import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { Send, Clock, CheckCircle2, XCircle, ArrowRight, FolderKanban } from 'lucide-react';

export default function MyApplications() {
  const { user } = useAuth();
  const toast = useToast();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadApplications = async () => {
    if (!user?.user_id) return;
    setLoading(true);
    try {
      const data = await api.getUserApplications(user.user_id);
      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error(err.message || 'Failed to load your applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, [user]);

  return (
    <div className="main-content">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>My Applications</h1>
        <p>Track the status of your applications to join student projects</p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          Loading your submitted applications...
        </div>
      ) : applications.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
          <FolderKanban size={48} color="var(--text-light)" style={{ margin: '0 auto 1rem' }} />
          <h3>No applications submitted yet</h3>
          <p style={{ maxWidth: '400px', margin: '0 auto 1.5rem' }}>
            Browse open projects across AI, Web Development, Systems, and more, and apply with your skills.
          </p>
          <Link to="/projects" className="btn btn-primary">
            Explore Open Projects
          </Link>
        </div>
      ) : (
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <div className="table-container" style={{ border: 'none' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Target Project</th>
                  <th>Domain</th>
                  <th>Your Pitch Note</th>
                  <th>Compatibility %</th>
                  <th>Lease / Expiry</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => {
                  const compScore = app.compatibility_score ?? app.priority_score ?? 70;
                  const hoursLeft = typeof app.hours_remaining === 'number' ? Math.round(app.hours_remaining) : 72;
                  const isExpired = app.is_expired || (hoursLeft <= 0 && app.status === 'pending');

                  return (
                    <tr key={app.application_id || app.id}>
                      <td>
                        <Link to={`/projects/${app.project_id}`} style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                          {app.project_title || `Project #${app.project_id}`}
                        </Link>
                      </td>
                      <td>
                        <span className="badge badge-primary">{app.project_domain || 'General'}</span>
                      </td>
                      <td style={{ maxWidth: '280px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {app.message || '(No pitch provided)'}
                      </td>
                      <td>
                        <span className={`badge ${
                          compScore >= 80 ? 'badge-success' : compScore >= 60 ? 'badge-primary' : 'badge-warning'
                        }`} style={{ fontWeight: 700 }}>
                          {compScore}% Match
                        </span>
                      </td>
                      <td>
                        {app.status === 'pending' ? (
                          isExpired ? (
                            <span className="badge badge-danger">Expired</span>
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
                          {app.status === 'accepted' && <CheckCircle2 size={12} />}
                          {app.status === 'rejected' && <XCircle size={12} />}
                          {app.status === 'pending' && !isExpired && <Clock size={12} />}
                          {isExpired && app.status === 'pending' ? 'Expired (72h)' : app.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <Link to={`/projects/${app.project_id}`} className="btn btn-secondary btn-sm">
                          View Project <ArrowRight size={13} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
