import React, { useMemo, useState } from "react";
import {
  Users, Bell, Search, Plus, ChevronRight, ChevronDown, Zap, CalendarDays,
  Check, Clock3, CircleDot, SlidersHorizontal, Github, Linkedin, MapPin,
  MoreHorizontal, X, Send, Settings, ExternalLink, UserRound, BriefcaseBusiness,
  ClipboardList, Vote, LayoutDashboard, UserPlus, CheckCircle2, AlertCircle
} from "lucide-react";

const initialTeams = [
  {
    id: 1, name: "Hackathon Crew", initials: "HC", type: "Hackathon",
    description: "Building a smart campus solution for the upcoming hackathon.",
    skills: ["SwiftUI", "UI/UX"], members: 3, capacity: 4, roles: 1,
    owner: "Aditya Bhardwaj", joined: true,
    people: ["Aditya Bhardwaj", "Riya Sharma", "Karan Mehta"],
    tasks: [
      { id: 1, title: "Submit prototype", owner: "Aditya", due: "Today", done: false },
      { id: 2, title: "Review requirements", owner: "Bhavya", due: "Tomorrow", done: false },
      { id: 3, title: "Plan final demo", owner: "Piyush", due: "Completed", done: true }
    ],
    poll: { question: "Choose a project topic", options: [{ label: "Option A", votes: 2 }, { label: "Option B", votes: 1 }] }
  },
  {
    id: 2, name: "Web Builders", initials: "WB", type: "Project",
    description: "A small team building useful web apps for students.",
    skills: ["React", "Python"], members: 2, capacity: 5, roles: 3,
    owner: "Riya Sharma", joined: true,
    people: ["Riya Sharma", "Arjun Verma"],
    tasks: [{ id: 4, title: "Set up frontend", owner: "Riya", due: "Tomorrow", done: false }],
    poll: { question: "Pick a UI direction", options: [{ label: "Minimal", votes: 1 }, { label: "Colorful", votes: 1 }] }
  },
  {
    id: 3, name: "Campus Innovators", initials: "CI", type: "Competition",
    description: "Designing practical ideas to improve campus life.",
    skills: ["UI/UX", "Research"], members: 2, capacity: 4, roles: 2,
    owner: "Neha Kapoor", joined: false,
    people: ["Neha Kapoor", "Dev Malhotra"],
    tasks: [], poll: { question: "Select a problem area", options: [{ label: "Transport", votes: 2 }, { label: "Food", votes: 1 }] }
  },
  {
    id: 4, name: "Data Science Circle", initials: "DS", type: "Project",
    description: "Exploring data, machine learning and real-world datasets.",
    skills: ["Python", "Machine Learning"], members: 3, capacity: 5, roles: 2,
    owner: "Kabir Sethi", joined: false,
    people: ["Kabir Sethi", "Maya Singh", "Ishaan Rao"],
    tasks: [], poll: { question: "Which dataset should we use?", options: [{ label: "Public data", votes: 2 }, { label: "Survey", votes: 1 }] }
  }
];

const initialMembers = [
  { name: "Riya Sharma", initials: "RS", course: "Computer Science student", skills: ["React", "Python", "UI/UX"], interests: ["Hackathons", "Web apps"], available: true },
  { name: "Arjun Verma", initials: "AV", course: "Software Engineering student", skills: ["C++", "MySQL", "Backend"], interests: ["Open source", "Projects"], available: true },
  { name: "Neha Kapoor", initials: "NK", course: "Computer Science student", skills: ["Research", "UI/UX", "Figma"], interests: ["Competitions"], available: false },
  { name: "Kabir Sethi", initials: "KS", course: "Data Science student", skills: ["Python", "Machine Learning", "SQL"], interests: ["AI", "Hackathons"], available: true }
];

const initialProfile = {
  name: "Aditya Bhardwaj",
  initials: "AB",
  course: "Computer Science student",
  location: "Dehradun",
  bio: "iOS development and full-stack projects",
  skills: ["Swift", "Python", "UI/UX", "Web development", "C++"],
  interests: ["Hackathons", "App development", "Open source"],
  projects: [
    { name: "ArtKriti", detail: "iOS app development · SwiftUI" },
    { name: "Portfolio", detail: "Personal portfolio website" }
  ],
  available: true,
  preferredEvents: "Hackathons and college projects"
};

function Avatar({ initials, small = false }) {
  return <div className={`avatar ${small ? "avatar-small" : ""}`}>{initials}</div>;
}

function SectionTitle({ title, action, onAction }) {
  return (
    <div className="section-title">
      <h3>{title}</h3>
      {action && <button className="text-action" onClick={onAction}>{action} <ChevronRight size={14} /></button>}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={e => e.stopPropagation()}>
        <div className="modal-head"><h2>{title}</h2><button className="icon-button" onClick={onClose}><X size={18}/></button></div>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("Home");
  const [teams, setTeams] = useState(initialTeams);
  const [members] = useState(initialMembers);
  const [profile, setProfile] = useState(initialProfile);
  const [activeTeamId, setActiveTeamId] = useState(1);
  const [teamSubtab, setTeamSubtab] = useState("Overview");
  const [myTeamsTab, setMyTeamsTab] = useState("Joined");
  const [discoverTab, setDiscoverTab] = useState("Teams");
  const [query, setQuery] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [requests, setRequests] = useState([{ id: 101, teamId: 3, teamName: "Campus Innovators", status: "Pending" }]);
  const [activity, setActivity] = useState([
    { title: "Pending task", detail: "Submit prototype", time: "Today", status: "pending" },
    { title: "Active vote", detail: "Choose a project topic", time: "Tomorrow", status: "vote" },
    { title: "Team invitation", detail: "Swift Builders", time: "New", status: "invite" },
    { title: "Application update", detail: "Hackathon Crew", time: "Accepted", status: "accepted" }
  ]);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [modal, setModal] = useState("");
  const [newTeam, setNewTeam] = useState({ name: "", type: "Project", description: "", skills: "", capacity: "4" });
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileDraft, setProfileDraft] = useState(profile);
  const [skillInput, setSkillInput] = useState("");
  const [projectDraft, setProjectDraft] = useState({ name: "", detail: "" });
  const [taskDraft, setTaskDraft] = useState("");
  const [pollDraft, setPollDraft] = useState("");
  const [notice, setNotice] = useState("");

  const activeTeam = teams.find(t => t.id === activeTeamId) || teams[0];
  const joinedTeams = teams.filter(t => t.joined);
  const createdTeams = teams.filter(t => t.owner === profile.name);
  const filteredTeams = useMemo(() => teams.filter(team => {
    const text = `${team.name} ${team.type} ${team.description} ${team.skills.join(" ")}`.toLowerCase();
    const matchesQuery = text.includes(query.toLowerCase());
    const matchesSkills = selectedSkills.length === 0 || selectedSkills.some(s => team.skills.includes(s));
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(team.type);
    return matchesQuery && matchesSkills && matchesType;
  }), [teams, query, selectedSkills, selectedTypes]);

  const showNotice = message => {
    setNotice(message);
    window.clearTimeout(showNotice.timer);
    showNotice.timer = window.setTimeout(() => setNotice(""), 2600);
  };

  const goToDiscover = mode => {
    setTab("Discover");
    setDiscoverTab(mode || "Teams");
    setQuery("");
  };

  const requestJoin = team => {
    if (requests.some(r => r.teamId === team.id)) {
      showNotice("You have already requested to join this team.");
      return;
    }
    if (team.members >= team.capacity) {
      showNotice("This team is currently full.");
      return;
    }
    setRequests(prev => [...prev, { id: Date.now(), teamId: team.id, teamName: team.name, status: "Pending" }]);
    setActivity(prev => [{ title: "Application sent", detail: team.name, time: "Just now", status: "pending" }, ...prev]);
    showNotice(`Join request sent to ${team.name}.`);
  };

  const createTeam = e => {
    e.preventDefault();
    if (!newTeam.name.trim()) return;
    const created = {
      id: Date.now(), name: newTeam.name.trim(),
      initials: newTeam.name.trim().split(/\s+/).map(x => x[0]).join("").slice(0, 2).toUpperCase(),
      type: newTeam.type, description: newTeam.description.trim() || "A new team looking for collaborators.",
      skills: newTeam.skills.split(",").map(s => s.trim()).filter(Boolean),
      members: 1, capacity: Number(newTeam.capacity), roles: Math.max(0, Number(newTeam.capacity) - 1),
      owner: profile.name, joined: true, people: [profile.name], tasks: [],
      poll: { question: "What should we work on first?", options: [{ label: "Plan the project", votes: 0 }, { label: "Research ideas", votes: 0 }] }
    };
    setTeams(prev => [created, ...prev]);
    setActiveTeamId(created.id);
    setMyTeamsTab("Created");
    setTeamSubtab("Overview");
    setModal("");
    setNewTeam({ name: "", type: "Project", description: "", skills: "", capacity: "4" });
    setTab("My Teams");
    showNotice("Your team has been created.");
  };

  const updateTeam = (id, updater) => setTeams(prev => prev.map(t => t.id === id ? updater(t) : t));
  const toggleTask = taskId => updateTeam(activeTeam.id, t => ({
    ...t, tasks: t.tasks.map(task => task.id === taskId ? { ...task, done: !task.done, due: !task.done ? "Completed" : "In progress" } : task)
  }));
  const addTask = e => {
    e.preventDefault();
    if (!taskDraft.trim()) return;
    updateTeam(activeTeam.id, t => ({ ...t, tasks: [...t.tasks, { id: Date.now(), title: taskDraft.trim(), owner: profile.name.split(" ")[0], due: "New", done: false }] }));
    setTaskDraft("");
    showNotice("Task added to the team.");
  };
  const vote = optionIndex => {
    updateTeam(activeTeam.id, t => ({
      ...t, poll: { ...t.poll, options: t.poll.options.map((o, i) => ({ ...o, votes: o.votes + (i === optionIndex ? 1 : 0) })) }
    }));
    showNotice("Your vote has been recorded.");
  };
  const addPoll = e => {
    e.preventDefault();
    if (!pollDraft.trim()) return;
    updateTeam(activeTeam.id, t => ({ ...t, poll: { question: pollDraft.trim(), options: [{ label: "Yes", votes: 0 }, { label: "No", votes: 0 }] } }));
    setPollDraft("");
    showNotice("New poll created.");
  };
  const saveProfile = e => {
    e.preventDefault();
    setProfile(profileDraft);
    setEditingProfile(false);
    showNotice("Profile changes saved.");
  };
  const addProfileSkill = () => {
    const value = skillInput.trim();
    if (value && !profileDraft.skills.some(s => s.toLowerCase() === value.toLowerCase())) {
      setProfileDraft(p => ({ ...p, skills: [...p.skills, value] }));
      setSkillInput("");
    }
  };
  const addProject = e => {
    e.preventDefault();
    if (!projectDraft.name.trim()) return;
    setProfile(p => ({ ...p, projects: [...p.projects, { ...projectDraft }] }));
    setProjectDraft({ name: "", detail: "" });
    setModal("");
    showNotice("Project added to your profile.");
  };
  const acceptRequest = id => {
    const req = requests.find(r => r.id === id);
    if (!req) return;
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: "Accepted" } : r));
    updateTeam(req.teamId, t => ({ ...t, joined: true, members: Math.min(t.capacity, t.members + 1), people: [...t.people, profile.name] }));
    showNotice(`You joined ${req.teamName}.`);
  };
  const rejectRequest = id => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: "Declined" } : r));
    showNotice("Request declined.");
  };

  const navItems = ["Home", "Discover", "My Teams", "Profile"];

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand-lockup" onClick={() => setTab("Home")}>
          <span className="brand-mark"><Users size={19}/></span>
          <span>Find My Team</span>
        </button>
        <nav className="main-nav">
          {navItems.map(item => (
            <button key={item} className={`nav-item ${tab === item ? "active" : ""}`} onClick={() => setTab(item)}>{item}</button>
          ))}
        </nav>
        <div className="top-actions">
          <div className="notification-wrap">
            <button className="icon-button notification-button" onClick={() => setNotificationsOpen(v => !v)} aria-label="Notifications">
              <Bell size={19}/>{activity.length > 0 && <i />}
            </button>
            {notificationsOpen && <div className="notification-popover">
              <div className="popover-title">Notifications <span>{activity.length} new</span></div>
              {activity.slice(0, 4).map((a, i) => <div className="notification-row" key={i}><span className="notification-dot"/><div><b>{a.title}</b><small>{a.detail} · {a.time}</small></div></div>)}
              <button className="popover-link" onClick={() => { setTab("Home"); setNotificationsOpen(false); }}>View activity</button>
            </div>}
          </div>
          <button className="user-chip" onClick={() => setTab("Profile")}><Avatar initials={profile.initials} small/></button>
        </div>
      </header>

      <main className="page-wrap">
        {tab === "Home" && (
          <div className="page-content">
            <div className="welcome-row"><div><h1>Welcome back, {profile.name.split(" ")[0]}</h1><p>Find teammates, join projects and keep track of your work.</p></div></div>
            <div className="home-top-grid">
              <section className="panel build-panel">
                <h2>Build your next team</h2>
                <p>Discover people with complementary skills and shared interests.</p>
                <div className="button-row">
                  <button className="primary-button" onClick={() => goToDiscover("Teams")}>Find a team</button>
                  <button className="secondary-button" onClick={() => goToDiscover("Members")}>Find members</button>
                </div>
              </section>
              <section className="panel urgent-panel">
                <div className="inline-heading"><Zap size={18}/><h3>Urgent recruitment</h3></div>
                <p>Need a teammate for an upcoming event?</p>
                <span className="muted-small">Explore time-sensitive openings.</span>
                <button className="outline-wide" onClick={() => goToDiscover("Urgent")}>View urgent openings</button>
              </section>
            </div>

            <div className="home-main-grid">
              <div className="home-left">
                <SectionTitle title="Recommended teams" action="See all" onAction={() => goToDiscover("Teams")}/>
                <div className="team-card-grid">
                  {teams.slice(0, 2).map(team => <TeamMiniCard key={team.id} team={team} onOpen={() => { setActiveTeamId(team.id); setTab("My Teams"); }} onRequest={() => requestJoin(team)}/>)}
                </div>
                <SectionTitle title="Upcoming deadlines"/>
                <section className="panel deadlines-panel">
                  <div className="deadline-item"><div><b>Prototype submission</b><small>Team Alpha · Tomorrow</small></div><span>Tomorrow</span></div>
                  <div className="deadline-item"><div><b>Project topic voting</b><small>Team Alpha · Choose a topic</small></div><span>Closes Friday</span></div>
                </section>
              </div>
              <div className="home-right">
                <SectionTitle title="Your activity"/>
                <section className="panel activity-panel">
                  {activity.slice(0, 5).map((item, i) => <div className="activity-item" key={i}>
                    <span className={`activity-marker ${item.status}`} />
                    <div className="activity-copy"><b>{item.title}</b><small>{item.detail}</small></div>
                    <span className="activity-time">{item.time}</span>
                  </div>)}
                </section>
              </div>
            </div>
          </div>
        )}

        {tab === "Discover" && (
          <div className="page-content">
            <div className="page-heading"><div><h1>Discover</h1><p>Find compatible teams and members based on your skills, interests and availability.</p></div></div>
            <div className="search-bar">
              <Search size={18}/>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by team name, event or skill..." onKeyDown={e => e.key === "Enter" && setQuery(e.target.value)}/>
              {query && <button className="clear-search" onClick={() => setQuery("")}><X size={15}/></button>}
              <button className="primary-button search-submit" onClick={() => {}}>Search</button>
            </div>
            <div className="segmented tabs-discover">
              {["Teams", "Members", "Urgent"].map(x => <button key={x} className={discoverTab === x ? "selected" : ""} onClick={() => setDiscoverTab(x)}>{x}</button>)}
            </div>

            {discoverTab === "Members" ? (
              <div className="discover-layout">
                <FilterPanel selectedSkills={selectedSkills} setSelectedSkills={setSelectedSkills} selectedTypes={selectedTypes} setSelectedTypes={setSelectedTypes} memberMode/>
                <div className="results-area">
                  <div className="results-heading"><h3>People you may want to work with</h3><span>Sort: Best match <ChevronDown size={13}/></span></div>
                  <div className="member-grid">
                    {members.filter(m => `${m.name} ${m.skills.join(" ")} ${m.interests.join(" ")}`.toLowerCase().includes(query.toLowerCase()) && (selectedSkills.length === 0 || selectedSkills.some(s => m.skills.includes(s)))).map(m => <div className="panel member-card" key={m.name}>
                      <div className="member-head"><Avatar initials={m.initials}/><div><b>{m.name}</b><small>{m.course}</small></div><span className={`presence ${m.available ? "online" : ""}`}>{m.available ? "Available" : "Busy"}</span></div>
                      <div className="tag-list">{m.skills.map(s => <span key={s}>{s}</span>)}</div>
                      <div className="member-foot"><span>{m.interests.join(" · ")}</span><button className="small-outline" onClick={() => showNotice(`Connection request sent to ${m.name}.`)}>Connect</button></div>
                    </div>)}
                  </div>
                </div>
              </div>
            ) : (
              <div className="discover-layout">
                <FilterPanel selectedSkills={selectedSkills} setSelectedSkills={setSelectedSkills} selectedTypes={selectedTypes} setSelectedTypes={setSelectedTypes}/>
                <div className="results-area">
                  <div className="results-heading"><h3>{discoverTab === "Urgent" ? "Urgent openings" : "Compatible teams"}</h3><span>Sort: Best match <ChevronDown size={13}/></span></div>
                  <div className="discover-team-grid">
                    {filteredTeams.filter(t => discoverTab !== "Urgent" || t.roles > 0).map(team => <TeamDiscoverCard key={team.id} team={team} onRequest={() => requestJoin(team)} onOpen={() => { setActiveTeamId(team.id); setTab("My Teams"); }}/>)}
                    {filteredTeams.filter(t => discoverTab !== "Urgent" || t.roles > 0).length === 0 && <div className="empty-state">No matching teams. Try changing your search or filters.</div>}
                    {discoverTab === "Urgent" && <div className="panel urgent-opening-card"><div className="inline-heading"><Zap size={17}/><b>Urgent opening</b></div><h3>AI Hackathon — Developer needed</h3><p>Deadline tomorrow · 1 spot remaining</p><button className="outline-wide" onClick={() => showNotice("Opening details are available from the team organiser.")}>View requirement</button></div>}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "My Teams" && (
          <div className="page-content">
            <div className="page-heading teams-page-heading"><div><h1>My Teams</h1><p>Manage your groups, team members, tasks and decisions.</p></div><button className="primary-button" onClick={() => setModal("create-team")}><Plus size={15}/> Create team</button></div>
            <div className="segmented myteams-tabs">
              {["Joined", "Created", "Requests"].map(x => <button key={x} className={myTeamsTab === x ? "selected" : ""} onClick={() => setMyTeamsTab(x)}>{x}{x === "Requests" && requests.filter(r => r.status === "Pending").length > 0 ? ` (${requests.filter(r => r.status === "Pending").length})` : ""}</button>)}
            </div>
            {myTeamsTab === "Requests" ? (
              <section className="panel requests-panel">
                <SectionTitle title="Your applications"/>
                {requests.length === 0 && <div className="empty-state">You haven't sent any requests yet. Discover a team to get started.</div>}
                {requests.map(r => <div className="request-row" key={r.id}><div className="team-avatar">{r.teamName.split(" ").map(x => x[0]).join("").slice(0,2)}</div><div className="request-copy"><b>{r.teamName}</b><small>Join team application</small></div><span className={`request-status ${r.status.toLowerCase()}`}>{r.status}</span>{r.status === "Pending" && <button className="small-outline" onClick={() => setRequests(prev => prev.filter(x => x.id !== r.id))}>Withdraw</button>}</div>)}
              </section>
            ) : (
              <div className="myteams-layout">
                <section className="panel team-sidebar">
                  <h3>{myTeamsTab === "Created" ? "Teams you created" : "Your teams"}</h3>
                  {(myTeamsTab === "Created" ? createdTeams : joinedTeams).map(team => <button key={team.id} className={`team-side-item ${activeTeamId === team.id ? "chosen" : ""}`} onClick={() => { setActiveTeamId(team.id); setTeamSubtab("Overview"); }}>
                    <div className="team-avatar">{team.initials}</div><div><b>{team.name}</b><small>{team.members} members · {team.type}</small></div>
                  </button>)}
                  {(myTeamsTab === "Created" ? createdTeams : joinedTeams).length === 0 && <p className="muted-small">No teams here yet.</p>}
                </section>
                <section className="panel team-workspace">
                  <div className="workspace-heading"><div><h2>{activeTeam.name}</h2><p>{activeTeam.members} members · {activeTeam.type} team</p></div><button className="secondary-button" onClick={() => showNotice("Team management options are ready to connect to your backend.")}>Manage team</button></div>
                  <div className="segmented workspace-tabs">
                    {["Overview", "Members", "Tasks", "Voting"].map(x => <button key={x} className={teamSubtab === x ? "selected" : ""} onClick={() => setTeamSubtab(x)}>{x}</button>)}
                  </div>
                  {teamSubtab === "Overview" && <div className="overview-content">
                    <div className="progress-title"><b>Task progress</b><span>{activeTeam.tasks.filter(t => t.done).length} of {activeTeam.tasks.length} completed</span></div>
                    <div className="progress-track"><span style={{ width: `${activeTeam.tasks.length ? activeTeam.tasks.filter(t => t.done).length / activeTeam.tasks.length * 100 : 0}%` }}/></div>
                    <div className="overview-cards">
                      <div className="sub-panel"><div className="sub-panel-head"><h3>Tasks</h3><button className="small-outline" onClick={() => setTeamSubtab("Tasks")}><Plus size={13}/> Assign</button></div>
                        {activeTeam.tasks.slice(0,3).map(task => <div className="task-line" key={task.id}><span className={`task-check ${task.done ? "checked" : ""}`}>{task.done && <Check size={11}/>}</span><div><b>{task.title}</b><small>{task.owner} · {task.due}</small></div></div>)}
                        {activeTeam.tasks.length === 0 && <p className="muted-small">No tasks yet.</p>}
                      </div>
                      <div className="sub-panel"><div className="sub-panel-head"><h3>Voting</h3><button className="small-outline" onClick={() => setTeamSubtab("Voting")}><Plus size={13}/> New poll</button></div><b className="poll-question">{activeTeam.poll.question}</b>
                        {activeTeam.poll.options.map(o => <div className="vote-preview" key={o.label}><span>{o.label}</span><b>{o.votes} votes</b></div>)}
                        <button className="outline-wide" onClick={() => setTeamSubtab("Voting")}>Open vote</button>
                      </div>
                    </div>
                  </div>}
                  {teamSubtab === "Members" && <div className="members-content">
                    <div className="sub-panel-head"><h3>Team members ({activeTeam.people.length})</h3><button className="small-outline" onClick={() => showNotice("Invite link copied (demo).")}> <UserPlus size={13}/> Invite</button></div>
                    {activeTeam.people.map((person, i) => <div className="person-row" key={person}><Avatar initials={person.split(" ").map(x => x[0]).join("").slice(0,2)}/><div><b>{person}</b><small>{i === 0 ? "Team lead" : "Member"}</small></div>{i === 0 && <span className="role-pill">Lead</span>}</div>)}
                    <p className="muted-small">{Math.max(0, activeTeam.capacity - activeTeam.members)} open spots remaining</p>
                  </div>}
                  {teamSubtab === "Tasks" && <div className="tasks-content">
                    <form className="inline-form" onSubmit={addTask}><input value={taskDraft} onChange={e => setTaskDraft(e.target.value)} placeholder="Add a task for your team..." /><button className="primary-button"><Plus size={14}/> Add task</button></form>
                    {activeTeam.tasks.map(task => <button className="task-full-row" key={task.id} onClick={() => toggleTask(task.id)}><span className={`task-check ${task.done ? "checked" : ""}`}>{task.done && <Check size={11}/>}</span><span className={task.done ? "task-done" : ""}><b>{task.title}</b><small>{task.owner} · {task.due}</small></span><span className="task-toggle-label">{task.done ? "Completed" : "Mark done"}</span></button>)}
                    {activeTeam.tasks.length === 0 && <div className="empty-state">No tasks yet. Add the first task above.</div>}
                  </div>}
                  {teamSubtab === "Voting" && <div className="voting-content">
                    <form className="inline-form" onSubmit={addPoll}><input value={pollDraft} onChange={e => setPollDraft(e.target.value)} placeholder="Create a new poll question..." /><button className="primary-button"><Plus size={14}/> New poll</button></form>
                    <div className="poll-card"><h3>{activeTeam.poll.question}</h3><p className="muted-small">Select an option to cast your vote.</p>
                      {activeTeam.poll.options.map((option, i) => <button className="poll-option" key={option.label} onClick={() => vote(i)}><span>{option.label}</span><b>{option.votes} votes</b></button>)}
                    </div>
                  </div>}
                </section>
              </div>
            )}
          </div>
        )}

        {tab === "Profile" && (
          <div className="page-content">
            <div className="page-heading"><div><h1>My Profile</h1><p>Manage your public profile and control how teammates find you.</p></div></div>
            <section className="panel profile-hero">
              <Avatar initials={profile.initials}/>
              <div className="profile-hero-copy"><h2>{profile.name}</h2><p>{profile.course} · {profile.location}</p><span>{profile.bio}</span></div>
              <button className="primary-button edit-profile-button" onClick={() => { setProfileDraft(profile); setEditingProfile(true); }}>Edit profile</button>
            </section>
            <div className="profile-grid">
              <div className="profile-left-col">
                <section className="panel profile-info-panel">
                  <div className="profile-panel-heading"><h3>Skills</h3><button className="small-outline" onClick={() => { setProfileDraft(profile); setEditingProfile(true); }}><Plus size={13}/> Add skill</button></div>
                  <div className="tag-list profile-tags-list">{profile.skills.map(s => <span key={s}>{s}</span>)}</div>
                  <div className="thin-divider"/>
                  <h3>Interests</h3><div className="tag-list profile-tags-list">{profile.interests.map(s => <span key={s}>{s}</span>)}</div>
                </section>
                <section className="panel profile-info-panel">
                  <div className="profile-panel-heading"><h3>Projects and experience</h3><button className="small-outline" onClick={() => setModal("add-project")}><Plus size={13}/> Add project</button></div>
                  {profile.projects.map((project, i) => <div className="project-row" key={`${project.name}-${i}`}><div><b>{project.name}</b><small>{project.detail}</small></div>{i === profile.projects.length - 1 && <span className="project-link">Portfolio <ExternalLink size={12}/></span>}</div>)}
                </section>
              </div>
              <div className="profile-right-col">
                <section className="panel profile-info-panel">
                  <h3>Availability</h3>
                  <div className="availability-row"><div><b>Open to team invitations</b><small>Allow users to discover your profile.</small></div><button className={`switch ${profile.available ? "switch-on" : ""}`} onClick={() => setProfile(p => ({ ...p, available: !p.available }))}><span/></button></div>
                  <div className="thin-divider"/>
                  <h3>Preferred events</h3><p className="profile-muted">{profile.preferredEvents}</p>
                </section>
                <section className="panel profile-info-panel settings-panel">
                  <h3>Settings</h3>
                  {["Privacy & discovery", "Notification preferences"].map(s => <button key={s} onClick={() => showNotice(`${s} settings will be available in the next iteration.`)}>{s}<ChevronRight size={16}/></button>)}
                  <small>Account settings</small>
                </section>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="footer"><b>Find My Team</b><div><button onClick={() => showNotice("Help centre coming soon.")}>Help</button><span>·</span><button onClick={() => showNotice("Privacy information coming soon.")}>Privacy</button><span>·</span><button onClick={() => showNotice("Terms coming soon.")}>Terms</button></div></footer>

      {notice && <div className="toast"><CheckCircle2 size={17}/>{notice}</div>}

      {modal === "create-team" && <Modal title="Create a team" onClose={() => setModal("")}>
        <form className="modal-form" onSubmit={createTeam}>
          <label>Team name<input required value={newTeam.name} onChange={e => setNewTeam(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Campus App Builders"/></label>
          <label>Team type<select value={newTeam.type} onChange={e => setNewTeam(p => ({ ...p, type: e.target.value }))}><option>Project</option><option>Hackathon</option><option>Competition</option><option>Research</option></select></label>
          <label>Description<textarea value={newTeam.description} onChange={e => setNewTeam(p => ({ ...p, description: e.target.value }))} placeholder="What will your team work on?"/></label>
          <label>Skills needed <small>Separate skills with commas</small><input value={newTeam.skills} onChange={e => setNewTeam(p => ({ ...p, skills: e.target.value }))} placeholder="React, Python, UI/UX"/></label>
          <label>Team capacity<input type="number" min="2" max="20" value={newTeam.capacity} onChange={e => setNewTeam(p => ({ ...p, capacity: e.target.value }))}/></label>
          <button className="primary-button modal-submit"><Plus size={15}/> Create team</button>
        </form>
      </Modal>}

      {modal === "add-project" && <Modal title="Add a project" onClose={() => setModal("")}>
        <form className="modal-form" onSubmit={addProject}>
          <label>Project name<input required value={projectDraft.name} onChange={e => setProjectDraft(p => ({ ...p, name: e.target.value }))} placeholder="Project name"/></label>
          <label>Short description<input value={projectDraft.detail} onChange={e => setProjectDraft(p => ({ ...p, detail: e.target.value }))} placeholder="Tech stack or what you built"/></label>
          <button className="primary-button modal-submit"><Plus size={15}/> Add project</button>
        </form>
      </Modal>}

      {editingProfile && <Modal title="Edit your profile" onClose={() => setEditingProfile(false)}>
        <form className="modal-form" onSubmit={saveProfile}>
          <label>Full name<input value={profileDraft.name} onChange={e => setProfileDraft(p => ({ ...p, name: e.target.value, initials: e.target.value.split(" ").map(x => x[0]).join("").slice(0,2).toUpperCase() }))}/></label>
          <label>Course / role<input value={profileDraft.course} onChange={e => setProfileDraft(p => ({ ...p, course: e.target.value }))}/></label>
          <label>Location<input value={profileDraft.location} onChange={e => setProfileDraft(p => ({ ...p, location: e.target.value }))}/></label>
          <label>About you<input value={profileDraft.bio} onChange={e => setProfileDraft(p => ({ ...p, bio: e.target.value }))}/></label>
          <label>Skills <small>Current: {profileDraft.skills.join(", ")}</small>
            <div className="skill-edit-row"><input value={skillInput} onChange={e => setSkillInput(e.target.value)} placeholder="Add a skill"/><button type="button" className="secondary-button" onClick={addProfileSkill}>Add</button></div>
          </label>
          <div className="editable-tags">{profileDraft.skills.map(s => <button type="button" key={s} onClick={() => setProfileDraft(p => ({ ...p, skills: p.skills.filter(x => x !== s) }))}>{s} <X size={12}/></button>)}</div>
          <label>Interests <input value={profileDraft.interests.join(", ")} onChange={e => setProfileDraft(p => ({ ...p, interests: e.target.value.split(",").map(x => x.trim()).filter(Boolean) }))}/></label>
          <label>Preferred events<input value={profileDraft.preferredEvents} onChange={e => setProfileDraft(p => ({ ...p, preferredEvents: e.target.value }))}/></label>
          <button className="primary-button modal-submit"><Check size={15}/> Save profile</button>
        </form>
      </Modal>}
    </div>
  );
}

function TeamMiniCard({ team, onOpen, onRequest }) {
  return <section className="panel team-mini-card">
    <div className="team-card-heading"><div className="team-avatar">{team.initials}</div><div><b>{team.name}</b><small>{team.type} · {team.members} of {team.capacity} members</small></div></div>
    <div className="tag-list">{team.skills.map(s => <span key={s}>{s}</span>)}</div>
    <div className="team-card-footer"><small>{team.roles} role{team.roles === 1 ? "" : "s"} open</small><button className="small-outline" onClick={onOpen}>View team</button></div>
  </section>;
}

function TeamDiscoverCard({ team, onRequest, onOpen }) {
  return <section className="panel discover-team-card">
    <div className="team-card-heading"><div className="team-avatar">{team.initials}</div><div><b>{team.name}</b><small>{team.type} · {team.members} of {team.capacity} members</small></div></div>
    <div className="tag-list">{team.skills.map(s => <span key={s}>{s}</span>)}</div>
    <div className="team-card-footer"><small>{team.roles} roles open · Skill match</small><button className="small-outline" onClick={onRequest}>Request join</button></div>
    <button className="card-open-overlay" onClick={onOpen} aria-label={`Open ${team.name}`}/>
  </section>;
}

function FilterPanel({ selectedSkills, setSelectedSkills, selectedTypes, setSelectedTypes, memberMode = false }) {
  const skills = ["SwiftUI", "Python", "UI/UX", "React"];
  const types = ["Hackathon", "College project", "Competition"];
  const toggle = (value, current, setter) => setter(current.includes(value) ? current.filter(x => x !== value) : [...current, value]);
  return <aside className="panel filter-panel">
    <div className="filter-heading"><h3><SlidersHorizontal size={15}/> Filters</h3><button onClick={() => { setSelectedSkills([]); setSelectedTypes([]); }}>Clear</button></div>
    <b className="filter-label">Skill</b>
    {skills.map(s => <label className="check-option" key={s}><input type="checkbox" checked={selectedSkills.includes(s)} onChange={() => toggle(s, selectedSkills, setSelectedSkills)}/><span>{s}</span></label>)}
    {!memberMode && <>
      <div className="filter-divider"/>
      <b className="filter-label">Event type</b>
      {types.map(s => <label className="check-option" key={s}><input type="checkbox" checked={selectedTypes.includes(s)} onChange={() => toggle(s, selectedTypes, setSelectedTypes)}/><span>{s}</span></label>)}
    </>}
    <button className="outline-wide apply-filters" onClick={() => {}}>Apply filters</button>
  </aside>;
}
