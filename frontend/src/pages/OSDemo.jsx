import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useToast } from '../components/Toast';
import {
  Cpu,
  Clock,
  AlertTriangle,
  CheckCircle,
  RotateCcw,
  ArrowRight,
  ShieldAlert,
  Database,
  Layers,
  Sparkles,
  Info
} from 'lucide-react';

const processColors = {
  'P1': '#0284c7',
  'P2': '#6366f1',
  'P3': '#10b981',
  'P4': '#f59e0b',
  'P5': '#ec4899',
  'P6': '#8b5cf6'
};

export default function OSDemo() {
  const toast = useToast();

  const [activeTab, setActiveTab] = useState('scheduler');
  const [selectedAlgo, setSelectedAlgo] = useState('fcfs');
  const [useLiveData, setUseLiveData] = useState(false);

  const [schedData, setSchedData] = useState(null);
  const [deadlockData, setDeadlockData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadSimulations = async (live = useLiveData) => {
    setLoading(true);
    try {
      const [sched, deadlock] = await Promise.all([
        api.getSchedulerSimulation(live),
        api.getDeadlockSimulation()
      ]);
      setSchedData(sched);
      setDeadlockData(deadlock);
    } catch (err) {
      toast.error(err.message || 'Failed to load OS simulation data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSimulations(useLiveData);
  }, []);

  const currentSched = schedData ? schedData[selectedAlgo] : null;

  return (
    <div className="main-content">

      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', background: 'var(--accent-light)', color: 'var(--accent-hover)', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          <Cpu size={14} /> Systems Engineering Demonstrator
        </div>
        <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>Operating Systems & Concurrency Engine</h1>
        <p>Live execution of CPU scheduling algorithms, Wait-For Graph deadlock detection, and ACID row-level locking</p>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--border)', marginBottom: '2rem' }}>
        <button
          onClick={() => setActiveTab('scheduler')}
          className={`btn ${activeTab === 'scheduler' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ borderRadius: 'var(--radius-md) var(--radius-md) 0 0', borderBottom: 'none' }}
        >
          <Cpu size={16} /> 1. CPU Scheduling Simulation
        </button>
        <button
          onClick={() => setActiveTab('deadlock')}
          className={`btn ${activeTab === 'deadlock' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ borderRadius: 'var(--radius-md) var(--radius-md) 0 0', borderBottom: 'none' }}
        >
          <AlertTriangle size={16} /> 2. Deadlock Detection (WFG)
        </button>
        <button
          onClick={() => setActiveTab('db_concurrency')}
          className={`btn ${activeTab === 'db_concurrency' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ borderRadius: 'var(--radius-md) var(--radius-md) 0 0', borderBottom: 'none' }}
        >
          <Database size={16} /> 3. Production ACID Concurrency
        </button>
        <button
          onClick={() => setActiveTab('real_life_os')}
          className={`btn ${activeTab === 'real_life_os' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ borderRadius: 'var(--radius-md) var(--radius-md) 0 0', borderBottom: 'none' }}
        >
          <Clock size={16} /> 4. Real-Life OS: Leases & Aging
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          Computing simulation schedules from C++ Crow engine...
        </div>
      ) : (
        <>

          {activeTab === 'scheduler' && (
            <div>

              <div className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => setSelectedAlgo('fcfs')}
                      className={`btn btn-sm ${selectedAlgo === 'fcfs' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                      FCFS (First-Come, First-Served)
                    </button>
                    <button
                      onClick={() => setSelectedAlgo('priority')}
                      className={`btn btn-sm ${selectedAlgo === 'priority' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                      Priority with Aging (Starvation Prevention)
                    </button>
                    <button
                      onClick={() => setSelectedAlgo('round_robin')}
                      className={`btn btn-sm ${selectedAlgo === 'round_robin' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                      Round Robin (Quantum = 2)
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => {
                        const next = !useLiveData;
                        setUseLiveData(next);
                        loadSimulations(next);
                      }}
                      className={`btn btn-sm ${useLiveData ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ border: useLiveData ? '1px solid var(--accent)' : undefined }}
                    >
                      <Database size={14} /> {useLiveData ? 'Data: Live Applications (DB)' : 'Data: Sample Workload'}
                    </button>

                    <button onClick={() => loadSimulations(useLiveData)} className="btn btn-secondary btn-sm">
                      <RotateCcw size={14} /> Re-simulate
                    </button>
                  </div>
                </div>

                {schedData?.data_source && (
                  <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)', fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className={`badge ${schedData.is_live_data ? 'badge-success' : 'badge-neutral'}`} style={{ fontSize: '0.7rem' }}>
                      {schedData.is_live_data ? 'LIVE DB DATA' : 'DEMO BENCHMARK'}
                    </span>
                    <span>Source: <strong>{schedData.data_source}</strong> ({schedData.task_count || 5} processes scheduled)</span>
                  </div>
                )}
              </div>

              {currentSched && (
                <>

                  <div className="grid-stats" style={{ marginBottom: '1.5rem' }}>
                    <div className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Algorithm
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '0.25rem' }}>
                        {currentSched.algorithm}
                      </div>
                    </div>

                    <div className="card" style={{ borderLeft: '4px solid var(--accent)' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Avg Waiting Time
                      </div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '0.25rem', color: 'var(--accent)' }}>
                        {currentSched.avg_waiting_time?.toFixed(2)} ms
                      </div>
                    </div>

                    <div className="card" style={{ borderLeft: '4px solid var(--success)' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Avg Turnaround Time
                      </div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '0.25rem', color: 'var(--success)' }}>
                        {currentSched.avg_turnaround_time?.toFixed(2)} ms
                      </div>
                    </div>

                    <div className="card" style={{ borderLeft: '4px solid var(--warning)' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Starvation Prevention
                      </div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, marginTop: '0.25rem', color: selectedAlgo === 'priority' ? 'var(--success)' : 'var(--text-muted)' }}>
                        {selectedAlgo === 'priority' ? 'Active (Aging +1/tick)' : 'N/A'}
                      </div>
                    </div>
                  </div>

                  <div className="card" style={{ padding: '1.75rem', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <h3 style={{ fontSize: '1.1rem' }}>Gantt Chart Execution Timeline</h3>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                        Total Time: {currentSched.gantt_chart?.slice(-1)[0]?.end_time || 0} ms
                      </span>
                    </div>

                    <div className="gantt-chart">
                      {currentSched.gantt_chart?.map((seg, idx) => {
                        const totalTime = currentSched.gantt_chart?.slice(-1)[0]?.end_time || 1;
                        const duration = seg.end_time - seg.start_time;
                        const widthPct = (duration / totalTime) * 100;
                        const color = processColors[seg.process_id] || '#0284c7';

                        return (
                          <div
                            key={idx}
                            className="gantt-segment"
                            style={{
                              width: `${widthPct}%`,
                              backgroundColor: color,
                              borderRight: '1px solid #ffffff'
                            }}
                            title={`${seg.process_id} (${seg.start_time}ms - ${seg.end_time}ms)`}
                          >
                            <span>{seg.process_id}</span>
                            <span style={{ fontSize: '0.65rem', opacity: 0.9 }}>{duration}ms</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="gantt-timeline">
                      <span>0 ms</span>
                      {currentSched.gantt_chart?.map((seg, idx) => (
                        <span key={idx}>{seg.end_time} ms</span>
                      ))}
                    </div>
                  </div>

                  <div className="card" style={{ padding: '1.75rem' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Process Execution Metrics</h3>
                    <div className="table-container">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Process ID</th>
                            <th>Arrival Time</th>
                            <th>Burst Time</th>
                            <th>Priority</th>
                            <th>Completion Time</th>
                            <th>Turnaround Time (T)</th>
                            <th>Waiting Time (W)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentSched.tasks?.map((m) => (
                           <tr key={m.id}>
                              <td>
                                <span style={{
                                  display: 'inline-block',
                                  width: '10px',
                                  height: '10px',
                                  borderRadius: '50%',
                                  backgroundColor: processColors[m.id] || '#0284c7',
                                  marginRight: '0.5rem'
                                }} />
                                <strong>{m.id}</strong>
                              </td>
                              <td>{m.arrival_time} ms</td>
                              <td>{m.burst_time} ms</td>
                              <td>{m.priority}</td>
                              <td>{m.completion_time} ms</td>
                              <td><strong>{m.turnaround_time} ms</strong></td>
                              <td><strong>{m.waiting_time} ms</strong></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          
          {activeTab === 'deadlock' && deadlockData && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card" style={{ padding: '1.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                  <AlertTriangle
                    size={24}
                    color={deadlockData.deadlock_scenario?.has_deadlock ? 'var(--danger)' : 'var(--success)'}
                  />
                  <h2 style={{ fontSize: '1.4rem' }}>Wait-For Graph (WFG) Analysis</h2>
                </div>

                <p style={{ marginBottom: '1.5rem', lineHeight: 1.6 }}>
                  In operating systems and distributed transaction managers, a <strong>Wait-For Graph (WFG)</strong> is a directed graph where nodes represent active processes and directed edges indicate that one process is waiting for another.
                  A cycle in the graph indicates a <strong>deadlock</strong> (circular wait condition).
                </p>

                <div style={{
                  backgroundColor: deadlockData.deadlock_scenario?.has_deadlock ? 'var(--danger-light)' : 'var(--success-light)',
                  border: `1px solid ${deadlockData.deadlock_scenario?.has_deadlock ? 'var(--danger)' : 'var(--success)'}`,
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontWeight: 700,
                    color: deadlockData.deadlock_scenario?.has_deadlock ? '#991b1b' : '#065f46',
                    marginBottom: '0.35rem'
                  }}>
                    {deadlockData.deadlock_scenario?.has_deadlock ? (
                      <>
                        <ShieldAlert size={18} /> Deadlock Detected!
                      </>
                    ) : (
                      <>
                        <CheckCircle size={18} /> No Deadlock Present
                      </>
                    )}
                  </div>

                  <div style={{ fontSize: '0.9rem', color: deadlockData.deadlock_scenario?.has_deadlock ? '#7f1d1d' : '#064e3b' }}>
                    <strong>Detected Cycle: </strong>
                    <code style={{ background: '#ffffff', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                      {deadlockData.deadlock_scenario?.cycle_nodes?.join(' -> ') || 'None'}
                    </code>
                  </div>

                  <p style={{ marginTop: '0.75rem', fontSize: '0.85rem' }}>
                    {deadlockData.deadlock_scenario?.explanation}
                  </p>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '1.5rem',
                  marginBottom: '1.5rem'
                }}>
                  <div className="card" style={{ background: 'var(--bg-alt)' }}>
                    <h4 style={{ fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                      Deadlock Wait-For Graph Dependencies
                    </h4>

                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.4rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.85rem'
                    }}>
                      {deadlockData.deadlock_scenario?.graph?.edges?.map((edge, idx) => (
                        <div key={idx} style={{
                          background: '#ffffff',
                          padding: '0.4rem 0.75rem',
                          borderRadius: '4px',
                          border: '1px solid var(--border)'
                        }}>
                          {edge.from} -&gt; {edge.to}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card" style={{ background: 'var(--bg-alt)' }}>
                    <h4 style={{ fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                      Resolution Strategy: Victim Selection
                    </h4>

                    <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                      The deadlock detector identifies a process in the circular wait cycle as a potential victim for termination and rollback.
                    </p>

                    <div style={{
                      background: '#ffffff',
                      padding: '0.75rem',
                      borderRadius: '4px',
                      border: '1px solid var(--border)',
                      marginBottom: '0.75rem'
                    }}>
                      <div>
                        <strong>Selected Victim: </strong>
                        <span className="badge badge-danger">
                          {deadlockData.deadlock_scenario?.victim_aborted || 'Not identified'}
                        </span>
                      </div>

                      <div style={{
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                        marginTop: '0.5rem'
                      }}>
                        Action: Victim selected for proposed rollback and resource recovery.
                      </div>
                    </div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: 'var(--text-muted)',
                      fontSize: '0.85rem',
                      fontWeight: 600
                    }}>
                      <Info size={16} />
                      Actual rollback is not executed in this simulation.
                    </div>
                  </div>
                </div>

                <div className="card" style={{
                  background: 'var(--bg-alt)',
                  marginTop: '1rem'
                }}>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>
                    Safe Wait-For Graph Scenario
                  </h4>

                  <div style={{
                    color: deadlockData.safe_scenario?.has_deadlock ? 'var(--danger)' : 'var(--success)',
                    fontWeight: 700,
                    marginBottom: '0.75rem'
                  }}>
                    {deadlockData.safe_scenario?.has_deadlock
                      ? 'Deadlock detected'
                      : 'No deadlock detected - system is safe'}
                  </div>

                  <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                    {deadlockData.safe_scenario?.explanation}
                  </p>

                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem'
                  }}>
                    {deadlockData.safe_scenario?.graph?.edges?.map((edge, idx) => (
                      <div key={idx} style={{
                        background: '#ffffff',
                        padding: '0.4rem 0.75rem',
                        borderRadius: '4px',
                        border: '1px solid var(--border)'
                      }}>
                        {edge.from} -&gt; {edge.to}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}


          {activeTab === 'db_concurrency' && (
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <Database size={24} color="var(--primary)" />
                <h2 style={{ fontSize: '1.4rem' }}>Production Database Concurrency Control</h2>
              </div>

              <p style={{ marginBottom: '1.5rem', lineHeight: 1.6 }}>
                Unlike educational algorithms running in simulated memory, TeamForge's production backend implements <strong>strict ACID concurrency control</strong> using MySQL 8.0 InnoDB row-level locking to prevent race conditions during project membership and application acceptance.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card" style={{ background: 'var(--bg-alt)' }}>
                  <h4 style={{ fontSize: '1rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>1. Pessimistic Locking</h4>
                  <p style={{ fontSize: '0.85rem' }}>
                    When accepting an applicant via <code>POST /api/applications/:id/accept</code>, the C++ backend initiates an explicit transaction:
                  </p>
                  <pre style={{ background: '#0f172a', color: '#f8fafc', padding: '0.75rem', borderRadius: '6px', fontSize: '0.75rem', marginTop: '0.5rem', overflowX: 'auto' }}>
{`START TRANSACTION;
SELECT current_members, max_members
FROM projects WHERE project_id = ?
FOR UPDATE;`}
                  </pre>
                </div>

                <div className="card" style={{ background: 'var(--bg-alt)' }}>
                  <h4 style={{ fontSize: '1rem', color: 'var(--accent)', marginBottom: '0.5rem' }}>2. Atomicity & Invariant Check</h4>
                  <p style={{ fontSize: '0.85rem' }}>
                    The transaction verifies the invariant <code>current_members &lt; max_members</code> while holding the exclusive lock:
                  </p>
                  <pre style={{ background: '#0f172a', color: '#f8fafc', padding: '0.75rem', borderRadius: '6px', fontSize: '0.75rem', marginTop: '0.5rem', overflowX: 'auto' }}>
{`UPDATE applications
SET status = 'accepted'
WHERE application_id = ?;

INSERT INTO team_members ...;
COMMIT;`}
                  </pre>
                </div>

                <div className="card" style={{ background: 'var(--bg-alt)' }}>
                  <h4 style={{ fontSize: '1rem', color: 'var(--success)', marginBottom: '0.5rem' }}>3. Race Condition Prevention</h4>
                  <p style={{ fontSize: '0.85rem' }}>
                    If two project leads or concurrent requests attempt to accept the final spot at the exact same millisecond:
                  </p>
                  <div style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>
                    The second transaction blocks until the first commits, observes <code>current_members == max_members</code>, rolls back cleanly, and returns <strong>HTTP 409 Conflict</strong>.
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'real_life_os' && (
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <Clock size={24} color="var(--accent)" />
                <h2 style={{ fontSize: '1.4rem' }}>Real-Life Operating Systems Mapping: Leases & Starvation Aging</h2>
              </div>

              <p style={{ marginBottom: '1.5rem', lineHeight: 1.6 }}>
                In TeamForge, student applications and team formation requests are treated as <strong>first-class OS Processes</strong> competing for bounded <strong>Resource Units</strong> (open team membership slots). This eliminates two fundamental distributed systems pitfalls:
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card" style={{ background: 'var(--bg-alt)', borderLeft: '4px solid var(--accent)' }}>
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--text-main)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Sparkles size={16} color="var(--accent)" /> 1. Priority Aging (No Starvation)
                  </h4>
                  <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                    <strong>Problem:</strong> Indecisive project owners ignore good candidates (e.g. 70% match) waiting for a hypothetical "100% unicorn", causing applicants to starve indefinitely in the pending queue.
                  </p>
                  <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                    <strong>OS Solution:</strong> Dynamic Aging Formula:
                  </p>
                  <div style={{ background: '#0f172a', color: '#38bdf8', padding: '0.65rem', borderRadius: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                    Effective_Priority(t) = Base_Match_Score + (hours_pending × 0.45)
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    As time elapses, an applicant's priority naturally rises, floating them to the top of the owner's review board and guaranteeing bounded wait time!
                  </p>
                </div>

                <div className="card" style={{ background: 'var(--bg-alt)', borderLeft: '4px solid var(--danger)' }}>
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--text-main)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <ShieldAlert size={16} color="var(--danger)" /> 2. 72-Hour Lease (No Indefinite Deadlock)
                  </h4>
                  <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                    <strong>Problem:</strong> Student A holds a provisional spot in Team 1 while waiting on Team 2. Student B holds a spot in Team 2 while waiting on Team 1. Circular wait freezes both teams.
                  </p>
                  <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                    <strong>OS Solution:</strong> Distributed Lease Timeout:
                  </p>
                  <div style={{ background: '#0f172a', color: '#f87171', padding: '0.65rem', borderRadius: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                    Lease_Timeout = 72.0 Hours (3 Days)
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    If a request is not accepted or rejected within 72 hours, the lease expires automatically, preemption occurs, and resource slots are returned to the platform pool!
                  </p>
                </div>
              </div>

              <div style={{ background: 'var(--bg-alt)', borderRadius: 'var(--radius-md)', padding: '1.5rem', border: '1px solid var(--border)' }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Why Deterministic Algorithms Outperform Machine Learning Here</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', fontSize: '0.85rem' }}>
                  <div>
                    <strong style={{ color: 'var(--primary)' }}>Zero Cold-Start:</strong>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      ML models fail without thousands of historical interaction logs. Our set-theoretic containment engine works accurately on day 1.
                    </p>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--success)' }}>100% Explainability:</strong>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      Breakdown is fully transparent: 50% Skill Overlap + 30% Experience Alignment + 20% DSA Proficiency.
                    </p>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--accent)' }}>Microsecond Latency:</strong>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      Runs natively in C++ (&lt; 5 microseconds) without heavy Python or GPU framework overhead.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
