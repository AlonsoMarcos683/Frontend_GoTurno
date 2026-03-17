const BASE = "http://localhost:8000";

/* =========================
   Helpers: Cookies + CSRF
========================= */
function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
  return null;
}


function csrfHeader() {
  const token = getCookie("XSRF-TOKEN");
  return token ? decodeURIComponent(token) : "";
}

function baseHeaders(extra = {}) {
  const xsrf = csrfHeader();
  return {
    "Accept": "application/json",
    "X-Requested-With": "XMLHttpRequest",
    ...(xsrf ? { "X-XSRF-TOKEN": xsrf } : {}),
    ...extra,
  };
}

async function parseJsonSafe(r) {
  return await r.json().catch(() => ({}));
}

function buildError(data, status) {
  
  if (data?.message) return new Error(data.message);

  
  if (data?.errors) {
    const firstKey = Object.keys(data.errors)[0];
    const firstMsg = data.errors[firstKey]?.[0];
    return new Error(firstMsg || `HTTP ${status}`);
  }

  return new Error(`HTTP ${status}`);
}

/* =========================
   HTTP Methods
========================= */
async function jget(url) {
  const r = await fetch(url, {
    method: "GET",
    credentials: "include",
    headers: baseHeaders(),
  });

  const data = await parseJsonSafe(r);
  if (!r.ok) throw buildError(data, r.status);
  return data;
}

async function jpost(url, body) {
  const r = await fetch(url, {
    method: "POST",
    credentials: "include",
    headers: baseHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(body ?? {}),
  });

  const data = await parseJsonSafe(r);
  if (!r.ok) throw buildError(data, r.status);
  return data;
}

async function jpatch(url, body) {
  const r = await fetch(url, {
    method: "PATCH",
    credentials: "include",
    headers: baseHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(body ?? {}),
  });

  const data = await parseJsonSafe(r);
  if (!r.ok) throw buildError(data, r.status);
  return data;
}

async function jdel(url) {
  const r = await fetch(url, {
    method: "DELETE",
    credentials: "include",
    headers: baseHeaders(),
  });

  const data = await parseJsonSafe(r);
  if (!r.ok) throw buildError(data, r.status);
  return data;
}

/* =========================
   API
========================= */
export const api = {
  desks: () => jget(`${BASE}/api/desks`),
  
  csrf: async () => {
    await fetch(`${BASE}/sanctum/csrf-cookie`, {
      credentials: "include",
      headers: {
        "Accept": "application/json",
        "X-Requested-With": "XMLHttpRequest",
      },
    });
  },

  
  login: async (email, password) => {
    await api.csrf();
    return jpost(`${BASE}/login`, { email, password });
  },

  me: () => jget(`${BASE}/api/me`),

  logout: async () => {
    await api.csrf(); 
    return jpost(`${BASE}/api/logout`, {});
  },

  /* =========================
     Turnos
  ========================= */
  ping: () => jget(`${BASE}/api/ping`),

  services: () => jget(`${BASE}/api/services`),

  createTicket: (service_id) =>
    jpost(`${BASE}/api/tickets`, { service_id }),

  queue: (deskId) =>
    jget(`${BASE}/api/desks/${deskId}/queue`),

  next: (deskId) =>
    jpost(`${BASE}/api/desks/${deskId}/next`, {}),

  recall: (ticketId) =>
    jpost(`${BASE}/api/tickets/${ticketId}/recall`, {}),

  finish: (ticketId) =>
    jpost(`${BASE}/api/tickets/${ticketId}/finish`, {}),

  display: () =>
    jget(`${BASE}/api/display`),

  /* =========================
     Admin: Usuarios / Roles
  ========================= */
  adminUsers: () =>
    jget(`${BASE}/api/admin/users`),

  adminCreateUser: async (payload) => {
    await api.csrf();
    return jpost(`${BASE}/api/admin/users`, payload);
  },

  adminUpdateUser: async (id, payload) => {
    await api.csrf();
    return jpatch(`${BASE}/api/admin/users/${id}`, payload);
  },

  adminToggleUser: async (id) => {
    await api.csrf();
    return jpatch(`${BASE}/api/admin/users/${id}/toggle`, {});
  },

  adminDeleteUser: async (id) => {
    await api.csrf();
    return jdel(`${BASE}/api/admin/users/${id}`);
  },
};