// The ONLY place that talks to the backend. Pages call api.get/post/put/patch/del and receive the
// unwrapped `data` of the {ok, data} envelope, or an ApiError is thrown.
//
//   const teams = await api.get("/teams/mine");
//   await api.post("/teams", { name: "..." });
//   await api.get("/discover/teams", { q: "react", skills: "React,Python" });   // 2nd arg = query params

const BASE_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:5000/api").replace(/\/$/, "");
const TOKEN_KEY = "tf_token";

export const tokenStore = {
  get: () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } },
  set: t => { try { localStorage.setItem(TOKEN_KEY, t); } catch { /* storage blocked */ } },
  clear: () => { try { localStorage.removeItem(TOKEN_KEY); } catch { /* storage blocked */ } },
};

export class ApiError extends Error {
  constructor(status, code, message, fields) {
    super(message);
    this.status = status;   // HTTP status (0 = network failure)
    this.code = code;       // machine readable, e.g. "validation_error", "conflict"
    this.fields = fields || null; // { fieldName: "message" } for validation errors
  }
}

let onUnauthorized = null;
/** AuthContext registers a callback that clears the session when the server answers 401. */
export function setUnauthorizedHandler(fn) { onUnauthorized = fn; }

async function request(method, path, { body, params } = {}) {
  let url = BASE_URL + path;
  if (params) {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => { if (v !== undefined && v !== null && v !== "") qs.append(k, v); });
    const s = qs.toString();
    if (s) url += "?" + s;
  }
  const headers = {};
  const token = tokenStore.get();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  let res;
  try {
    res = await fetch(url, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
  } catch {
    throw new ApiError(0, "network_error", "Cannot reach the server. Check that the backend is running.");
  }

  let payload = null;
  try { payload = await res.json(); } catch { /* empty / non-JSON body */ }

  if (!res.ok || !payload || payload.ok === false) {
    const err = payload && payload.error ? payload.error : {};
    if (res.status === 401 && token && onUnauthorized) onUnauthorized();
    throw new ApiError(res.status, err.code || "error", err.message || `Request failed (${res.status}).`, err.fields);
  }
  return payload.data;
}

export const api = {
  get: (path, params) => request("GET", path, { params }),
  post: (path, body) => request("POST", path, { body: body ?? {} }),
  put: (path, body) => request("PUT", path, { body: body ?? {} }),
  patch: (path, body) => request("PATCH", path, { body: body ?? {} }),
  del: (path, body) => request("DELETE", path, { body }),
};
