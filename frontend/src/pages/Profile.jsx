import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { 
  User, 
  Mail, 
  Briefcase, 
  Award, 
  Github, 
  Linkedin, 
  Edit3, 
  Save, 
  X, 
  Calendar,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export default function Profile() {
  const { id } = useParams();
  const { user: authUser, refreshUser } = useAuth();
  const toast = useToast();

  const isSelf = !id || (authUser && String(authUser.user_id) === String(id));
  const targetId = id || authUser?.user_id;

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [editData, setEditData] = useState({
    name: '',
    bio: '',
    github_url: '',
    linkedin_url: '',
    exp_yrs: 0,
    dsa_experience: 'beginner',
    status: 'free',
    skills: ''
  });

  const loadProfile = async () => {
    if (!targetId) return;
    setLoading(true);
    try {
      const data = await api.getUser(targetId);
      setProfile(data);
      setEditData({
        name: data.name || '',
        bio: data.bio || '',
        github_url: data.github_url || '',
        linkedin_url: data.linkedin_url || '',
        exp_yrs: data.exp_yrs || 0,
        dsa_experience: data.dsa_experience || 'beginner',
        status: data.status || 'free',
        skills: Array.isArray(data.skills) ? data.skills.join(', ') : ''
      });
    } catch (err) {
      toast.error(err.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, [targetId]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const skillsArray = typeof editData.skills === 'string'
        ? editData.skills.split(',').map(s => s.trim()).filter(Boolean)
        : (editData.skills || []);

      await api.updateUser(targetId, {
        ...editData,
        skills: skillsArray
      });
      toast.success('Profile updated successfully!');
      setIsEditing(false);
      await loadProfile();
      if (isSelf) {
        await refreshUser();
      }
    } catch (err) {
      toast.error(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="main-content" style={{ textAlign: 'center', padding: '5rem 0' }}>
        <h2>Loading student profile...</h2>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="main-content">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <h2>Profile Not Found</h2>
          <p>The student profile could not be loaded.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="card" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #0284c7 0%, #6366f1 100%)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                fontWeight: 800
              }}>
                {profile.name?.charAt(0)?.toUpperCase() || 'S'}
              </div>
              <div>
                <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>{profile.name}</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  <Mail size={15} /> {profile.email}
                </div>
              </div>
            </div>

            {isSelf && !isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="btn btn-secondary btn-sm"
              >
                <Edit3 size={15} /> Edit Profile
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
            <span className="badge badge-accent" style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}>
              <Award size={14} /> DSA: {profile.dsa_experience || 'None'}
            </span>
            <span className="badge badge-primary" style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}>
              <Briefcase size={14} /> {profile.exp_yrs || 0} Years Experience
            </span>
            <span className={`badge ${profile.status === 'busy' ? 'badge-warning' : 'badge-success'}`} style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}>
              <ShieldCheck size={14} /> {profile.status === 'busy' ? 'Busy with Project' : 'Available for Teams'}
            </span>
            <span className="badge badge-neutral" style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}>
              Role: {profile.role || 'Student'}
            </span>
          </div>

          {isEditing ? (
            <form onSubmit={handleSave} style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Update Your Information</h3>

              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">DSA Experience</label>
                  <select
                    className="form-select"
                    value={editData.dsa_experience}
                    onChange={(e) => setEditData({ ...editData, dsa_experience: e.target.value })}
                  >
                    <option value="none">None</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Years of Experience</label>
                  <input
                    type="number"
                    min="0"
                    max="15"
                    className="form-input"
                    value={editData.exp_yrs}
                    onChange={(e) => setEditData({ ...editData, exp_yrs: parseInt(e.target.value, 10) || 0 })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Availability Status</label>
                  <select
                    className="form-select"
                    value={editData.status}
                    onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                  >
                    <option value="free">Available for Teams (free)</option>
                    <option value="busy">Busy with Commitments (busy)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Technical Skills (Comma-separated)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. C++, React, MySQL, Multithreading"
                    value={editData.skills}
                    onChange={(e) => setEditData({ ...editData, skills: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Bio & Interests</label>
                <textarea
                  className="form-textarea"
                  value={editData.bio}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  rows={3}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">GitHub URL</label>
                  <input
                    type="url"
                    className="form-input"
                    value={editData.github_url}
                    onChange={(e) => setEditData({ ...editData, github_url: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">LinkedIn URL</label>
                  <input
                    type="url"
                    className="form-input"
                    value={editData.linkedin_url}
                    onChange={(e) => setEditData({ ...editData, linkedin_url: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsEditing(false)}
                >
                  <X size={15} /> Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  <Save size={15} /> {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          ) : (
            <div>
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>About</h3>
                <p style={{ color: 'var(--text-main)', lineHeight: 1.6 }}>
                  {profile.bio || 'No bio provided yet.'}
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Skills & Technologies</h3>
                {Array.isArray(profile.skills) && profile.skills.length > 0 ? (
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {profile.skills.map((skill, idx) => (
                      <span key={idx} className="badge badge-primary" style={{ fontSize: '0.85rem', padding: '0.35rem 0.75rem' }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    No skills listed yet. Click &quot;Edit Profile&quot; to add your technical stack.
                  </p>
                )}
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {profile.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Github size={16} /> GitHub Profile <ExternalLink size={12} />
                  </a>
                )}
                {profile.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Linkedin size={16} /> LinkedIn Profile <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
