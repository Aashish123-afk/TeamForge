import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { User, Mail, Key, Github, Linkedin, Award, Briefcase, FileText, UserPlus } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    bio: '',
    github_url: '',
    linkedin_url: '',
    exp_yrs: 0,
    dsa_experience: 'beginner'
  });
  const [submitting, setSubmitting] = useState(false);

  const { register, login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'exp_yrs' ? parseInt(value, 10) || 0 : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      toast.error('Name, email, and password are required');
      return;
    }
    if (formData.password.length < 8) {
      toast.error('Password must be at least 8 characters long');
      return;
    }

    setSubmitting(true);
    try {
      await register(formData);
      toast.success('Registration successful! Logging you in...');
      await login(formData.email, formData.password);
      navigate('/projects');
    } catch (err) {
      toast.error(err.message || 'Registration failed. Please check inputs.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="main-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ maxWidth: '680px', width: '100%' }}>
        <div className="card" style={{ padding: '2.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Create Student Profile</h1>
            <p>Join TeamForge to collaborate with other developers</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <User size={15} /> Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="Alex Rivers"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Mail size={15} /> University Email *
                </label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="alex@university.edu"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Key size={15} /> Password *
              </label>
              <input
                type="password"
                name="password"
                className="form-input"
                placeholder="At least 8 characters"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Award size={15} /> DSA Experience Level
                </label>
                <select
                  name="dsa_experience"
                  className="form-select"
                  value={formData.dsa_experience}
                  onChange={handleChange}
                >
                  <option value="none">None</option>
                  <option value="beginner">Beginner (Arrays, Strings)</option>
                  <option value="intermediate">Intermediate (Trees, Graphs, DP)</option>
                  <option value="advanced">Advanced (Competitive Programming)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Briefcase size={15} /> Years of Experience
                </label>
                <input
                  type="number"
                  name="exp_yrs"
                  min="0"
                  max="15"
                  className="form-input"
                  value={formData.exp_yrs}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <FileText size={15} /> Bio & Interests
              </label>
              <textarea
                name="bio"
                className="form-textarea"
                placeholder="Briefly describe your technical interests, favorite tech stack, and what projects you want to build..."
                value={formData.bio}
                onChange={handleChange}
                rows={3}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Github size={15} /> GitHub Profile URL
                </label>
                <input
                  type="url"
                  name="github_url"
                  className="form-input"
                  placeholder="https://github.com/username"
                  value={formData.github_url}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Linkedin size={15} /> LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  name="linkedin_url"
                  className="form-input"
                  placeholder="https://linkedin.com/in/username"
                  value={formData.linkedin_url}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.75rem', marginTop: '1rem' }}
              disabled={submitting}
            >
              {submitting ? 'Registering...' : (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <UserPlus size={18} /> Register Student Account
                </span>
              )}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem' }}>
            Already registered?{' '}
            <Link to="/login" style={{ fontWeight: 600 }}>
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
