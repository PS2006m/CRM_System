const API_BASE = '/api';

export const api = {
  getToken() {
    return localStorage.getItem('crm_token');
  },

  setToken(token) {
    localStorage.setItem('crm_token', token);
  },

  clearToken() {
    localStorage.removeItem('crm_token');
    localStorage.removeItem('crm_user');
  },

  getUser() {
    const user = localStorage.getItem('crm_user');
    return user ? JSON.parse(user) : null;
  },

  setUser(user) {
    localStorage.setItem('crm_user', JSON.stringify(user));
  },

  isAuthenticated() {
    return !!this.getToken();
  },

  async request(endpoint, options = {}) {
    const token = this.getToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    if (res.status === 401) {
      this.clearToken();
      window.location.href = '/login';
      throw new Error('Session expired');
    }

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
  },

  // Auth
  async login(email, password) {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken(data.token);
    this.setUser(data.user);
    return data;
  },

  async register(name, email, password) {
    const data = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    this.setToken(data.token);
    this.setUser(data.user);
    return data;
  },

  logout() {
    this.clearToken();
    window.location.href = '/login';
  },

  // Data
  getContacts() { return this.request('/contacts'); },
  createContact(data) { return this.request('/contacts', { method: 'POST', body: JSON.stringify(data) }); },
  getDeals() { return this.request('/deals'); },
  createDeal(data) { return this.request('/deals', { method: 'POST', body: JSON.stringify(data) }); },

  // Profile
  async updateProfile(name, email) {
    const data = await this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify({ name, email }),
    });
    this.setToken(data.token);
    this.setUser(data.user);
    return data;
  },
};
