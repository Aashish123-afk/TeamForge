const API_BASE = import.meta.env.VITE_API_URL || '/api';

function getToken() {
  return localStorage.getItem('teamforge_token');
}

async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMsg = (data && (data.error || data.message)) || `Request failed with status ${response.status}`;
    const err = new Error(errorMsg);
    err.status = response.status;
    err.data = data;
    throw err;
  }

  return data;
}

function normalizeProject(p) {
  if (!p) return p;
  return {
    ...p,
    project_id: p.project_id || p.id,
    creator_id: p.creator_id || p.created_by
  };
}

export const api = {
  async register(userData) {
    return request('/users/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  },

  async login(email, password) {
    const res = await request('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    return {
      token: res.access_token || res.token,
      user: {
        user_id: res.user_id,
        name: res.name,
        email: res.email,
        role: res.role
      }
    };
  },

  async logout() {
    try {
      await request('/users/logout', { method: 'POST' });
    } catch (e) {
      console.warn('Logout warning:', e);
    } finally {
      localStorage.removeItem('teamforge_token');
      localStorage.removeItem('teamforge_user');
    }
  },

  async getUser(userId) {
    return request(`/users/${userId}`);
  },

  async updateUser(userId, data) {
    return request(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  async getProjects(params = {}) {
    const searchParams = new URLSearchParams();
    if (params.domain && params.domain !== 'all') {
      searchParams.append('domain', params.domain);
    }
    if (params.search) {
      searchParams.append('search', params.search);
    }
    const query = searchParams.toString() ? `?${searchParams.toString()}` : '';
    const data = await request(`/projects${query}`);
    const arr = Array.isArray(data) ? data : (data && Array.isArray(data.projects) ? data.projects : []);
    return arr.map(normalizeProject);
  },

  async getProject(projectId) {
    const data = await request(`/projects/${projectId}`);
    return normalizeProject(data);
  },

  async createProject(projectData) {
    return request('/projects', {
      method: 'POST',
      body: JSON.stringify({
        status: 'open',
        ...projectData
      })
    });
  },

  async updateProject(projectId, projectData) {
    return request(`/projects/${projectId}`, {
      method: 'PUT',
      body: JSON.stringify(projectData)
    });
  },

  async getProjectMembers(projectId) {
    const data = await request(`/projects/${projectId}/members`);
    return Array.isArray(data) ? data : (data && Array.isArray(data.members) ? data.members : []);
  },

  async getProjectApplications(projectId) {
    const data = await request(`/projects/${projectId}/applications`);
    const apps = Array.isArray(data) ? data : (data && Array.isArray(data.applications) ? data.applications : []);
    return apps.map(a => ({
      ...a,
      application_id: a.application_id || a.id,
      applicant_name: a.applicant_name || a.name
    }));
  },

  async applyToProject(projectId, message) {
    return request(`/projects/${projectId}/apply`, {
      method: 'POST',
      body: JSON.stringify({ message })
    });
  },

  async getUserApplications(userId) {
    const data = await request(`/users/${userId}/applications`);
    const apps = Array.isArray(data) ? data : (data && Array.isArray(data.applications) ? data.applications : []);
    return apps.map(a => ({
      ...a,
      application_id: a.application_id || a.id,
      project_title: a.project_title || a.title,
      project_domain: a.project_domain || a.domain
    }));
  },

  async acceptApplication(applicationId) {
    return request(`/applications/${applicationId}/accept`, {
      method: 'POST'
    });
  },

  async rejectApplication(applicationId) {
    return request(`/applications/${applicationId}/reject`, {
      method: 'POST'
    });
  },

  async getSkills() {
    return request('/skills');
  },

  async getUserSkills(userId) {
    const data = await request(`/users/${userId}/skills`);
    return Array.isArray(data) ? data : (data && Array.isArray(data.skills) ? data.skills : []);
  },

  async updateUserSkills(userId, skills) {
    return request(`/users/${userId}/skills`, {
      method: 'PUT',
      body: JSON.stringify({ skills })
    });
  },

  async getSchedulerSimulation(live = false) {
    return request(live ? '/os/scheduler/simulate/live' : '/os/scheduler/simulate');
  },

  async getLiveSchedulerSimulation() {
    return request('/os/scheduler/simulate/live');
  },

  async getDeadlockSimulation() {
    return request('/os/deadlock/simulate');
  }
};
