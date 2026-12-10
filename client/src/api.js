export async function api(path, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {};
  if (options.body && !(options.body instanceof FormData))
    headers["Content-Type"] = "application/json";
  if (token) headers["Authorization"] = "Bearer " + token;

  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}
