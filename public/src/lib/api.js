async function request(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    credentials: "include",
    ...options,
    headers: options.body
      ? { "Content-Type": "application/json", ...options.headers }
      : options.headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok && !data.message) {
    data.message = "Something went wrong. Please try again.";
  }
  return data;
}

export const get = (path) => request(path);
export const send = (path, method, body) =>
  request(path, { method, body: JSON.stringify(body) });
export const signOut = () => send("/auth/signout", "POST", {});

export function shortText(value = "", max = 160) {
  return value.length > max ? `${value.slice(0, max).trim()}…` : value;
}

export function formatDate(date) {
  return date
    ? new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";
}
