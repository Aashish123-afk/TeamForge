# TeamForge - Find My Team

A university platform to discover teams and teammates, manage teams, collaborate (tasks, polls, announcements) and keep a profile.
**Stack:** React 18 + Vite (frontend) - Flask + PyMySQL (backend) - MySQL 8. Four primary tabs: **Discover, My Teams, Workspace, Profile**.
Global items: notification bell with unread count, login/register/logout, global search, avatar, success/error toasts.

```
frontend/   React app            backend/   Flask API (app/routes/*.py, tests/)
database/   schema.sql, seed.sql scripts/    setup.ps1, start.ps1, make_seed.py
AI_LOGS/    architecture, API contracts, feature matrix, test report, known issues
legacy/     original C++ Crow backend, old docs (kept for reference)
```

## Requirements (Windows 10/11)
Python 3.10+ (on PATH), Node.js 18+, MySQL 8.0 running locally (the `mysql` client is at `C:\Program Files\MySQL\MySQL Server 8.0\bin`).

## Install (first time) - PowerShell from the repo root
```powershell
cd C:\Users\Admin\Desktop\TeamForge
powershell -ExecutionPolicy Bypass -File scripts\setup.ps1          # installs packages, creates backend\.env with a random JWT secret
notepad backend\.env                                                 # set DB_PASSWORD (and DB_PORT if MySQL is not on 3306)
powershell -ExecutionPolicy Bypass -File scripts\setup.ps1 -LoadDatabase   # DROPS + recreates teamforge_db, loads schema and seed data
```
Manual equivalent:
```powershell
python -m pip install -r backend\requirements.txt
cd frontend; npm install; cd ..
copy backend\.env.example backend\.env      # then edit it (see below)
Get-Content database\schema.sql -Raw | mysql -u root -p
Get-Content database\seed.sql   -Raw | mysql -u root -p
```
`backend\.env` keys: `DB_HOST DB_PORT DB_USER DB_PASSWORD DB_NAME`, `JWT_SECRET_KEY` (32+ chars, **required** - the server refuses to start without it; generate with `python -c "import secrets; print(secrets.token_hex(32))"`), `JWT_EXPIRES_HOURS`, `CORS_ORIGINS`, `HOST`, `PORT`. Never commit `.env`.

## Run
```powershell
powershell -ExecutionPolicy Bypass -File scripts\start.ps1      # or double-click start.bat
```
or in two terminals:
```powershell
cd backend;  python app.py          # API  -> http://127.0.0.1:5000/api/health
cd frontend; npm run dev            # App  -> http://127.0.0.1:5173
```
Open **http://127.0.0.1:5173**. Seeded demo accounts (development only), password `Password123!`:
`aditya@example.com`, `riya@example.com`, `karan@example.com`, `arjun@example.com`, `neha@example.com`, `kabir@example.com`, `maya@example.com`, `ishaan@example.com`.
There is no site-wide admin account; team-level roles (owner / admin / member) are per team (e.g. Riya is admin of Hackathon Crew). These demo accounts exist only in the seed data - never use that password anywhere real.
If you do not want to use your own MySQL, `start.bat` can run a private dev instance on port 3307 (set `DB_PORT=3307`, empty `DB_PASSWORD` in `backend\.env`); automated tests always use their own throw-away database.
The frontend reads the API address from `VITE_API_URL` (default `http://127.0.0.1:5000/api`, see `frontend\.env.example`).

## Tests
```powershell
cd backend
python -m unittest discover -s tests -t .      # 116 tests; uses a throw-away database teamforge_test_<pid>, dropped on exit
cd ..\frontend; npm run build                  # production build check
```
Browser/API end-to-end scripts: `backend\tests\e2e_workflow.py` and `e2e_browser.py` (need `pip install playwright` and Edge; run them against a **throw-away** database - see `AI_LOGS\TEST_REPORT.md`).
Regenerate seed data: `python scripts\make_seed.py`.

## Documentation
`AI_LOGS\ARCHITECTURE.md`, `API_CONTRACTS.md`, `FEATURE_MATRIX.md`, `WORKER_ASSIGNMENTS.md`, `TEST_REPORT.md`, `CHANGELOG.md`, `KNOWN_ISSUES.md`.
