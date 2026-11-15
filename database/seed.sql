CREATE DATABASE IF NOT EXISTS teamforge_db;
USE teamforge_db;

INSERT INTO users (user_id, name, email, password_hash, bio, github_url, linkedin_url, exp_yrs, dsa_experience, status, role)
VALUES
(1, 'Aarav Sharma', 'aarav@example.com', '600000$e5aa215b5cc9c50715fd7a81f99b746d$a64a1d5310237be0a8806e624a9956ef4d174a6501421c1360a6536287ef5b48', 'C++ and backend development enthusiast.', 'https://github.com/aarav-demo', 'https://linkedin.com/in/aarav-demo', 1, 'intermediate', 'free', 'student'),
(2, 'Diya Verma', 'diya@example.com', '600000$e5aa215b5cc9c50715fd7a81f99b746d$a64a1d5310237be0a8806e624a9956ef4d174a6501421c1360a6536287ef5b48', 'Frontend developer interested in React.', 'https://github.com/diya-demo', 'https://linkedin.com/in/diya-demo', 1, 'beginner', 'free', 'student'),
(3, 'Kabir Singh', 'kabir@example.com', '600000$e5aa215b5cc9c50715fd7a81f99b746d$a64a1d5310237be0a8806e624a9956ef4d174a6501421c1360a6536287ef5b48', 'Interested in databases and machine learning.', 'https://github.com/kabir-demo', 'https://linkedin.com/in/kabir-demo', 2, 'advanced', 'busy', 'student'),
(4, 'Admin Demo', 'admin@example.com', '600000$e5aa215b5cc9c50715fd7a81f99b746d$a64a1d5310237be0a8806e624a9956ef4d174a6501421c1360a6536287ef5b48', 'Development administrator account.', NULL, NULL, 2, 'advanced', 'free', 'admin')
ON DUPLICATE KEY UPDATE
name=VALUES(name),
email=VALUES(email),
password_hash=VALUES(password_hash),
bio=VALUES(bio),
github_url=VALUES(github_url),
linkedin_url=VALUES(linkedin_url),
exp_yrs=VALUES(exp_yrs),
dsa_experience=VALUES(dsa_experience),
status=VALUES(status),
role=VALUES(role);

INSERT INTO user_projects (user_id, title, description, project_url)
VALUES
(1, 'High-Performance Cache', 'LRU cache implementation in C++20 with lock-free concurrency.', 'https://github.com/aarav-demo/hp-cache'),
(2, 'Student Portfolio Builder', 'Interactive React web app for student resume generation.', 'https://github.com/diya-demo/portfolio-builder'),
(3, 'Linear Regression Engine', 'Scratch implementation of stochastic gradient descent in Python.', 'https://github.com/kabir-demo/ml-engine')
ON DUPLICATE KEY UPDATE
title=VALUES(title),
description=VALUES(description),
project_url=VALUES(project_url);

INSERT INTO skills (name)
VALUES
('C++'),
('MySQL'),
('HTML'),
('CSS'),
('JavaScript'),
('React'),
('Machine Learning'),
('Python'),
('Crow'),
('Git')
ON DUPLICATE KEY UPDATE name=VALUES(name);

INSERT INTO user_skills (user_id, skill_id, proficiency)
SELECT u.user_id, s.id, x.proficiency
FROM (
SELECT 1 AS user_id, 'C++' AS skill_name, 'intermediate' AS proficiency
UNION ALL SELECT 1, 'MySQL', 'beginner'
UNION ALL SELECT 1, 'Crow', 'beginner'
UNION ALL SELECT 1, 'Git', 'intermediate'
UNION ALL SELECT 2, 'HTML', 'intermediate'
UNION ALL SELECT 2, 'CSS', 'intermediate'
UNION ALL SELECT 2, 'JavaScript', 'intermediate'
UNION ALL SELECT 2, 'React', 'beginner'
UNION ALL SELECT 3, 'MySQL', 'intermediate'
UNION ALL SELECT 3, 'Machine Learning', 'intermediate'
UNION ALL SELECT 3, 'Python', 'intermediate'
UNION ALL SELECT 4, 'MySQL', 'advanced'
) AS x
JOIN users u ON u.user_id = x.user_id
JOIN skills s ON s.name = x.skill_name
ON DUPLICATE KEY UPDATE proficiency = VALUES(proficiency);

INSERT INTO projects (id, title, description, domain, created_by, max_members, status)
VALUES
(1, 'TeamForge', 'A platform for students to discover projects and teammates.', 'Web Development', 1, 4, 'open'),
(2, 'Smart Price Predictor', 'Predict property prices using historical data.', 'Machine Learning', 3, 3, 'open'),
(3, 'Campus Task Manager', 'A web application for managing student tasks.', 'Web Development', 2, 4, 'in_progress')
ON DUPLICATE KEY UPDATE
title=VALUES(title),
description=VALUES(description),
domain=VALUES(domain),
created_by=VALUES(created_by),
max_members=VALUES(max_members),
status=VALUES(status);

INSERT INTO project_skills (project_id, skill_id, required_level)
SELECT x.project_id, s.id, x.required_level
FROM (
SELECT 1 AS project_id, 'C++' AS skill_name, 'intermediate' AS required_level
UNION ALL SELECT 1, 'MySQL', 'beginner'
UNION ALL SELECT 1, 'HTML', 'beginner'
UNION ALL SELECT 1, 'JavaScript', 'beginner'
UNION ALL SELECT 2, 'Machine Learning', 'intermediate'
UNION ALL SELECT 2, 'Python', 'intermediate'
UNION ALL SELECT 2, 'MySQL', 'beginner'
UNION ALL SELECT 3, 'HTML', 'intermediate'
UNION ALL SELECT 3, 'CSS', 'intermediate'
UNION ALL SELECT 3, 'React', 'beginner'
) AS x
JOIN skills s ON s.name = x.skill_name
ON DUPLICATE KEY UPDATE required_level = VALUES(required_level);

INSERT INTO team_members (project_id, user_id, member_role)
VALUES
(1, 1, 'owner'),
(1, 2, 'member'),
(2, 3, 'owner'),
(3, 2, 'owner')
ON DUPLICATE KEY UPDATE member_role = VALUES(member_role);

INSERT INTO applications (project_id, user_id, message, priority_score, status)
VALUES
(1, 3, 'I can help with MySQL and backend development.', 15, 'pending'),
(2, 1, 'I am interested in ML and can contribute C++ skills.', 10, 'pending'),
(3, 4, 'I would like to review this project.', 5, 'rejected')
ON DUPLICATE KEY UPDATE
message = VALUES(message),
priority_score = VALUES(priority_score),
status = VALUES(status);

SELECT user_id, name, email, dsa_experience, role FROM users;
SELECT id, name FROM skills;
SELECT id, title, status FROM projects;
SELECT project_id, user_id, priority_score, status FROM applications;
SELECT project_id, user_id, member_role FROM team_members;
