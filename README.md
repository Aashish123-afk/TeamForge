# TeamForge — University Student Collaboration Platform

TeamForge is a full-stack university student collaboration and teammate-matching platform designed for computer science and engineering students. It enables students to discover innovative technical projects, form teams with complementary skills, manage applications with transactional integrity, and explore foundational Operating Systems and DBMS concurrency principles.

---

## 🌟 Key Features

### 1. Modern Full-Stack Architecture
- **Frontend**: High-performance Single Page Application built with **React 18**, **Vite**, **React Router 6**, and modern styling.
- **Backend**: Native **C++20** multithreaded REST server built with **Crow 1.3.5** and OpenSSL.
- **Database**: **MySQL 8.0** with InnoDB row-level locking for strict ACID transactional guarantees.

### 2. Core Platform Capabilities
- **Authentication & Security**: PBKDF2-HMAC-SHA256 password hashing with 600,000 iterations, 16-byte random salts, constant-time verification (`CRYPTO_memcmp`), and 256-bit cryptographic bearer tokens.
- **Project Discovery & Filtering**: Live search by keywords and category filters (Web, AI/ML, Mobile, Cloud, Cybersecurity, Systems/OS, Blockchain).
- **Transactional Applications**: Students submit applications with pitches; project leads review requests and accept/reject candidates with capacity invariant enforcement.
- **Student Profiles & DSA Badges**: Showcase DSA experience levels (`none`, `beginner`, `intermediate`, `advanced`), GitHub repositories, LinkedIn profiles, and verified project history.

### 3. Integrated Operating Systems Demonstrator (`/os-demo`)
- **CPU Scheduling Algorithms**:
  - **First-Come, First-Served (FCFS)**: Non-preemptive queue execution.
  - **Priority Scheduling with Starvation Aging**: Starvation prevention metric dynamically boosts lower-priority process scores over wait ticks.
  - **Round Robin (Quantum = 2)**: Preemptive time-sliced execution.
  - **Visual Gantt Charts & Metrics**: Interactive timeline visualization with computed Turnaround Time ($T_i$) and Waiting Time ($W_i$).
- **Deadlock Detection & Resolution**:
  - **Wait-For Graph (WFG)**: Cycle detection using Depth-First Search with 3-color cycle detection.
  - **Victim Selection & Abortion**: Minimum-cost process preemption to break circular wait conditions.
- **Database Concurrency Controls**:
  - Real-world contrast between educational simulated algorithms and production ACID row-level locking (`SELECT ... FOR UPDATE`).

---

## 🚀 Quick Start Guide

### Prerequisites
- **Windows 10/11** with PowerShell
- **MySQL 8.0** running on `127.0.0.1:3306`
- **Node.js** (v18+) and npm
- **CMake** (3.20+) and **Visual Studio (MSVC)** for C++ backend compilation

---

### Step 1: Database Setup
1. Launch MySQL and run the hardening migration and seeds:
```powershell
# Navigate to project root
cd C:\Users\7092a\OneDrive\Documents\TeamForge

# Apply database migration and seed data
Get-Content database/migrations/001_schema_hardening.sql | mysql -u root -p teamforge_db
Get-Content database/seed.sql | mysql -u root -p teamforge_db
```

---

### Step 2: Start the C++ Crow Backend
1. Open a PowerShell terminal and set your MySQL password:
```powershell
$env:TEAMFORGE_DB_PASSWORD = "your_mysql_password"

# Run the compiled backend executable
.\backend-cpp\build-msvc\Debug\teamforge.exe
```
The Crow engine will start listening on `http://127.0.0.1:18080`.
Verify health by visiting: `http://127.0.0.1:18080/health`.

---

### Step 3: Start the React Frontend
1. Open a second PowerShell terminal:
```powershell
cd C:\Users\7092a\OneDrive\Documents\TeamForge\frontend

# Start the Vite development server
npm run dev
```
2. Open your browser to: **`http://localhost:5173`**

---

## 👥 Demo Test Accounts

The database includes pre-seeded student accounts for instant evaluation (Password for all accounts: **`Password123!`**):

| Student Name | Email | Technical Focus | DSA Level |
|---|---|---|---|
| **Aarav Sharma** | `aarav@example.com` | C++ Systems & Backend Lead | Intermediate |
| **Diya Verma** | `diya@example.com` | React Frontend Developer | Beginner |
| **Kabir Singh** | `kabir@example.com` | Machine Learning & Databases | Advanced |
| **Admin Demo** | `admin@example.com` | Platform Administrator | Advanced |

*(Note: The login page includes quick-fill buttons for each test account.)*

---

## 🎬 5-Minute Live Demonstration Script

1. **Explore Projects**: Navigate to `/projects`. Use domain pills (e.g. `AI & Machine Learning`, `Systems & OS`) and test the live search bar.
2. **Student Authentication**: Click **Login** and click the quick demo button for **Aarav (Backend Lead)**.
3. **Create a Project**: Click **Create Project**, enter title `"Distributed Raft Consensus in C++"`, select `"Systems & OS"`, set max capacity to 3, and submit.
4. **Applicant Workflow**:
   - Logout and log in as **Diya Verma** (`diya@example.com`).
   - Find Aarav's project, click **Apply to Join Team**, enter a pitch note, and submit.
   - Go to **My Applications** (`/my-applications`) to see the pending application status.
5. **Review & Transactional Acceptance**:
   - Log back in as **Aarav Sharma**.
   - Navigate to **My Projects** (`/my-projects`).
   - View Diya's incoming application and click **Accept**.
   - Verify that Diya is immediately added to the team roster and the project capacity increments transactionally.
6. **OS & Concurrency Simulator**:
   - Click **OS Simulator** in the top navigation (`/os-demo`).
   - Toggle between **FCFS**, **Priority with Aging**, and **Round Robin**. Examine the visual Gantt charts and average waiting times.
   - Click the **Deadlock Detection** tab to inspect the Wait-For Graph cycle detection and victim resolution.
   - Click the **Production ACID Concurrency** tab to inspect the `SELECT ... FOR UPDATE` row-level locking implementation.

---

## 📂 Project Structure

```
TeamForge/
├── backend-cpp/
│   ├── src/
│   │   ├── algorithms/
│   │   │   ├── scheduler.hpp          # FCFS, Priority Aging, Round Robin algorithms
│   │   │   └── deadlock_detector.hpp  # Wait-For Graph cycle detection & abortion
│   │   └── main.cpp                   # Crow REST API endpoints, CORS, transactions
│   ├── build-msvc/                    # Visual Studio build directory
│   └── CMakeLists.txt
├── frontend/
│   ├── src/
│   │   ├── components/                # Navbar, Footer, ProjectCard, Modal, Toast
│   │   ├── context/                   # AuthContext (token & user state)
│   │   ├── pages/                     # Landing, Login, Register, Projects, Details,
│   │   │                              # CreateProject, MyProjects, MyApplications,
│   │   │                              # Profile, OSDemo
│   │   ├── services/api.js            # Unified backend API client
│   │   ├── App.jsx                    # Route configuration & protected route guards
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── database/
│   ├── migrations/
│   │   └── 001_schema_hardening.sql   # Hardened constraints & profile additions
│   ├── schema.sql                     # Full canonical DDL
│   └── seed.sql                       # Seed data with 600,000-iter PBKDF2 hashes
└── docs/                              # Architecture, Audit & Feature Matrix
```
