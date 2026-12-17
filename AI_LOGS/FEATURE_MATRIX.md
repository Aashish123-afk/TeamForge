# Feature-to-Functionality Matrix

Status legend: PLANNED -> BUILT (code written) -> VERIFIED (tested against the real DB; see TEST_REPORT.md). Only the lead sets VERIFIED.

| # | Tab | Feature | Frontend (page) | Endpoint(s) | Tables | Worker | Status |
|---|---|---|---|---|---|---|---|
| 1 | Global | Register / login / logout | Login, Register, header | `/auth/*` | users, token_blocklist | 2 | PLANNED |
| 2 | Global | Route protection, role checks | App.jsx `RequireAuth`, `require_team_role` | JWT on all routes | - | 2 | PLANNED |
| 3 | Global | Notification bell + unread count + list + mark read | NotificationBell | `/notifications*` | notifications | 6 | PLANNED |
| 4 | Global | Notification preferences | Profile > Settings | `/profile/notification-preferences` | notification_prefs | 6 | PLANNED |
| 5 | Global | Global search -> Discover | header search | `/discover/teams`, `/discover/members` | - | 1+3 | PLANNED |
| 6 | Global | Toast success/error, avatar, logout | header, ToastContext | - | - | 1 | BUILT |
| 7 | Discover | Browse teams, search by name/event/skill | Discover (Teams) | `GET /discover/teams` | teams, team_skills | 3 | PLANNED |
| 8 | Discover | Filter by event type, availability (open/full), required role | filter panel | `GET /discover/teams` | team_requirements | 3 | PLANNED |
| 9 | Discover | Browse members; search by skill/interest/experience | Discover (Members) | `GET /discover/members` | users, user_skills, user_interests | 3 | PLANNED |
| 10 | Discover | Compatibility recommendations + match score | cards, "Recommended" | `GET /discover/recommendations` | - | 3 | PLANNED |
| 11 | Discover | View team profile / member profile | detail modal | `GET /teams/<id>`, `GET /users/<id>` | - | 3 (uses 4,6) | PLANNED |
| 12 | Discover | Apply to join a team | "Request join" | `POST /teams/<id>/applications` | applications | 3 | PLANNED |
| 13 | Discover | Invite a member to my team | "Invite" on member card | `POST /teams/<id>/invitations` | invitations | 3 | PLANNED |
| 14 | Discover | Emergency recruitment: publish + browse (Urgent tab) | Urgent tab, publish modal | `POST /teams/<id>/emergency`, `GET /discover/emergency` | emergency_requests | 3 | PLANNED |
| 15 | My Teams | Create team, edit, delete | create modal, Manage | `POST/PUT/DELETE /teams` | teams, team_skills, team_members | 4 | PLANNED |
| 16 | My Teams | Joined / Created lists | sidebar | `GET /teams/mine` | - | 4 | PLANNED |
| 17 | My Teams | Members list, change role/title, remove, leave, transfer | Members sub-tab | `/teams/<id>/members*`, `/leave`, `/transfer` | team_members | 4 | PLANNED |
| 18 | My Teams | Recruitment requirements CRUD | Recruitment sub-tab | `/teams/<id>/requirements*` | team_requirements | 4 | PLANNED |
| 19 | My Teams | Review applications: accept / reject | Requests sub-tab | `/teams/<id>/applications`, `/applications/<id>/accept|reject` | applications, team_members | 4 | PLANNED |
| 20 | My Teams | My sent applications + withdraw | Requests tab | `/applications/mine`, `/applications/<id>/withdraw` | applications | 4 | PLANNED |
| 21 | My Teams | Pending invitations (received): accept/decline; sent: revoke | Requests tab | `/invitations/*` | invitations | 4 | PLANNED |
| 22 | Workspace | Task create/assign/priority/deadline/status | Tasks sub-tab | `/teams/<id>/tasks`, `/tasks/<id>*` | tasks | 5 | PLANNED |
| 23 | Workspace | Progress dashboard | Dashboard sub-tab | `GET /teams/<id>/dashboard` | tasks | 5 | PLANNED |
| 24 | Workspace | Polls: create, vote, results, close | Polls sub-tab | `/teams/<id>/polls`, `/polls/<id>/vote|close` | polls, poll_options, poll_votes | 5 | PLANNED |
| 25 | Workspace | Announcements | Announcements sub-tab | `/teams/<id>/announcements` | announcements | 5 | PLANNED |
| 26 | Workspace | Activity history | Activity sub-tab | `GET /teams/<id>/activity` | activity_log | 5 | PLANNED |
| 27 | Workspace | Cross-team summary (my tasks, deadlines, open polls) | Workspace landing | `GET /workspace/summary` | - | 5 | PLANNED |
| 28 | Profile | View/edit profile, skills, interests, experience, achievements | Profile | `GET/PUT /profile` | users, user_skills, user_interests | 6 | PLANNED |
| 29 | Profile | Portfolio / GitHub / LinkedIn links, projects | Profile | `/profile`, `/profile/projects*` | user_projects | 6 | PLANNED |
| 30 | Profile | Availability toggle | Profile | `PATCH /profile/availability` | users | 6 | PLANNED |
| 31 | Profile | Privacy preferences | Profile > Settings | `/profile/privacy` | users | 6 | PLANNED |
| 32 | Profile | Account settings: change password, delete account | Profile > Settings | `/auth/change-password`, `/auth/account` | users | 2 (API) + 6 (UI) | PLANNED |

## Dummy / hardcoded elements in the new prototype (all to be removed)
`initialTeams`, `initialMembers`, `initialProfile`, seeded `requests` and `activity`; "Upcoming deadlines" (hardcoded Team Alpha);
"Urgent opening" card (hardcoded); `showNotice("... ready to connect to your backend")`, "Invite link copied (demo)",
"Connection request sent" (no backend), "Help/Privacy/Terms coming soon" footer buttons, "settings available in next iteration",
`Date.now()` ids, `owner === profile.name` matching, `Apply filters` / `Search` no-op buttons, fixed skill/type filter lists.
