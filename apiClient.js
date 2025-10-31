export const apiClient = {
  register: async ({ email, password }) => {
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    return { data, error: !res.ok ? data : null };
  },

  login: async ({ email, password }) => {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      credentials: 'include',
    });
    const data = await res.json();
    return { data, error: !res.ok ? data : null };
  },

  logout: async () => {
    const res = await fetch('http://localhost:5000/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });
    return { error: !res.ok ? await res.json() : null };
  },

  getSession: async () => {
    const res = await fetch('http://localhost:5000/api/auth/session', {
      credentials: 'include',
    });
    const data = await res.json();
    return { data: { session: data.session }, error: !res.ok ? data : null };
  },
};
