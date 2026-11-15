import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import ProjectCard from '../components/ProjectCard';
import { 
  Users, 
  Sparkles, 
  Rocket, 
  Cpu, 
  ShieldCheck, 
  Database, 
  ArrowRight,
  Code2,
  CheckCircle2
} from 'lucide-react';

export default function Landing() {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProjects()
      .then((data) => {
        const list = Array.isArray(data) ? data : (data && Array.isArray(data.projects) ? data.projects : []);
        setFeaturedProjects(list.slice(0, 3));
      })
      .catch((err) => {
        console.warn('Could not load featured projects:', err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <section style={{
        padding: '4rem 1.5rem',
        textAlign: 'center',
        background: 'linear-gradient(180deg, #f0f9ff 0%, #f8fafc 100%)',
        borderBottom: '1px solid var(--border)',
        marginBottom: '3rem'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.35rem 0.85rem',
            borderRadius: 'var(--radius-full)',
            background: 'var(--primary-light)',
            color: 'var(--primary-dark)',
            fontSize: '0.8rem',
            fontWeight: 700,
            marginBottom: '1.25rem'
          }}>
            <Sparkles size={14} /> University Student Collaboration Platform
          </div>

          <h1 style={{ fontSize: '2.75rem', marginBottom: '1.25rem', lineHeight: 1.15 }}>
            Build High-Impact Projects with the <span style={{ color: 'var(--primary)' }}>Right Teammates</span>
          </h1>

          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
            TeamForge connects university students across engineering, design, and systems.
            Discover active student projects, apply with your skills, or recruit top talent for your hackathon or capstone project.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/projects" className="btn btn-primary btn-lg">
              Explore Projects <ArrowRight size={18} />
            </Link>
            <Link to="/register" className="btn btn-secondary btn-lg">
              Create Student Account
            </Link>
            <Link to="/os-demo" className="btn btn-accent btn-lg" style={{ backgroundColor: '#4f46e5' }}>
              <Cpu size={18} /> View OS Simulation
            </Link>
          </div>
        </div>
      </section>

      <div className="main-content" style={{ padding: '0 1.5rem 3rem' }}>
        <section style={{ marginBottom: '4rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2>Engineered for Technical Excellence</h2>
            <p>From university teams to systems-level algorithm implementations</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            <div className="card">
              <div style={{ color: 'var(--primary)', marginBottom: '0.75rem' }}>
                <Users size={28} />
              </div>
              <h3 style={{ marginBottom: '0.5rem' }}>Skill-Based Matching</h3>
              <p style={{ fontSize: '0.875rem' }}>
                Showcase your DSA experience, technical stack, GitHub profile, and years of experience to match with complementary teammates.
              </p>
            </div>

            <div className="card">
              <div style={{ color: 'var(--success)', marginBottom: '0.75rem' }}>
                <Database size={28} />
              </div>
              <h3 style={{ marginBottom: '0.5rem' }}>ACID Concurrency</h3>
              <p style={{ fontSize: '0.875rem' }}>
                Project applications and team capacity enforcement rely on MySQL row-level locking (<code>SELECT ... FOR UPDATE</code>) to prevent race conditions.
              </p>
            </div>

            <div className="card">
              <div style={{ color: 'var(--accent)', marginBottom: '0.75rem' }}>
                <Cpu size={28} />
              </div>
              <h3 style={{ marginBottom: '0.5rem' }}>Real OS Algorithms</h3>
              <p style={{ fontSize: '0.875rem' }}>
                Demonstrating live CPU Scheduling (FCFS, Priority with Starvation Aging, Round Robin) and Wait-For Graph Deadlock Detection algorithms.
              </p>
            </div>

            <div className="card">
              <div style={{ color: '#0284c7', marginBottom: '0.75rem' }}>
                <Code2 size={28} />
              </div>
              <h3 style={{ marginBottom: '0.5rem' }}>Native C++20 Backend</h3>
              <p style={{ fontSize: '0.875rem' }}>
                Powered by a high-throughput modern C++ Crow HTTP engine with sub-millisecond response latency and native thread pooling.
              </p>
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
            <div>
              <h2>Featured Student Projects</h2>
              <p>Discover innovative software created by students on campus</p>
            </div>
            <Link to="/projects" className="btn btn-secondary btn-sm">
              View All Projects <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              Loading projects...
            </div>
          ) : featuredProjects.length > 0 ? (
            <div className="grid-projects">
              {featuredProjects.map((p) => (
                <ProjectCard key={p.project_id} project={p} />
              ))}
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <p>No projects found. Be the first to create one!</p>
              <Link to="/projects/create" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                Create a Project
              </Link>
            </div>
          )}
        </section>

        <section style={{
          background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '3rem 2rem',
          color: '#ffffff',
          textAlign: 'center'
        }}>
          <h2 style={{ color: '#ffffff', marginBottom: '1rem' }}>Ready to Launch Your Project?</h2>
          <p style={{ color: '#e0f2fe', maxWidth: '600px', margin: '0 auto 1.75rem' }}>
            Join university students who are turning hackathon ideas and coursework into real-world applications.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn" style={{ background: '#ffffff', color: '#0369a1', fontWeight: 700 }}>
              Join TeamForge Free
            </Link>
            <Link to="/projects" className="btn btn-secondary" style={{ background: 'transparent', color: '#ffffff', borderColor: '#bae6fd' }}>
              Browse Available Roles
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
