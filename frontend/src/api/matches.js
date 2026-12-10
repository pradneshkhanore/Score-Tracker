const API_URL = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

async function request(path, options = {}) {
  const { headers, ...rest } = options;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...rest,
      // Our default header, plus any extra headers the caller passes
      headers: { "Content-Type": "application/json", ...headers },
    });
  } catch {
    throw new Error("Cannot reach the server. It may be waking up, so try again in a minute.");
  }

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      if (typeof body.detail === "string") {
        message = body.detail;
      } else if (Array.isArray(body.detail)) {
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

export function deleteMatch(id, adminKey) {
  return request(`/matches/${id}`, {
    method: "DELETE",
    headers: { "X-Admin-Key": adminKey },
  });
}

export function deleteAllMatches(adminKey) {
  return request("/matches", {
    method: "DELETE",
    headers: { "X-Admin-Key": adminKey },
  });
}