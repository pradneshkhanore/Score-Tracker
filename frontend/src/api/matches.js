// Where the backend lives. Later we can change it without editing code.
const API_URL = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

// One function that every request goes through.
async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    // fetch itself failed: backend is off, or CORS blocked it
    throw new Error("Cannot reach the server. Is the backend running?");
  }

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      if (typeof body.detail === "string") {
        message = body.detail;
      } else if (Array.isArray(body.detail)) {
        // FastAPI validation errors come as a list
        message = body.detail.map((d) => d.msg).join("; ");
      }
    } catch {
      // body wasn't JSON, keep the default message
    }
    throw new Error(message);
  }

  return response.json();
}

export function saveMatch(match) {
  return request("/matches", { method: "POST", body: JSON.stringify(match) });
}

export function fetchMatches() {
  return request("/matches");
}

export function fetchMatch(id) {
  return request(`/matches/${id}`);
}

export function deleteMatch(id) {
  return request(`/matches/${id}`, { method: "DELETE" });
}

export function deleteAllMatches() {
  return request("/matches", { method: "DELETE" });
}