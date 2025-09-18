// Simple auth persistence with TTL (default 7 days)

const STORAGE_KEY = 'spg_auth_v1';

export function saveAuthSession(authObject, ttlDays = 7) {
  if (!authObject) return;
  try {
    const now = Date.now();
    const ttlMs = ttlDays * 24 * 60 * 60 * 1000;
    const payload = { data: authObject, expiresAt: now + ttlMs };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (_) {
    // ignore storage errors
  }
}

export function loadAuthSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.expiresAt) return null;
    if (Date.now() > parsed.expiresAt) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed.data || null;
  } catch (_) {
    return null;
  }
}

export function clearAuthSession() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (_) {
    // ignore
  }
}


