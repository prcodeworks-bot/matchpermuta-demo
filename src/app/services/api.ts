const API_URL = "http://localhost:8000";

export async function apiFetch(endpoint: string, options?: any) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!res.ok) {
    throw new Error("Error en API");
  }

  return res.json();
}