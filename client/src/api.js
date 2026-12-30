const API_BASE = import.meta.env.VITE_API_URL || '';

export async function getCategories() {
  const response = await fetch(`${API_BASE}/api/categories`);
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || 'Could not load categories.');
  }
  return payload.data;
}

export async function getTemplates(params = {}) {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value !== '' && value != null),
  );
  const response = await fetch(`${API_BASE}/api/templates?${query}`);
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || 'Could not load templates.');
  }
  return payload.data;
}

export async function getTemplate(id) {
  const response = await fetch(`${API_BASE}/api/templates/${encodeURIComponent(id)}`);
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || 'Could not load this template.');
  }
  return payload.data;
}
