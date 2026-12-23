const REMEMBER_KEY = "flb-erp-remember";
const LAST_ACTIVE_KEY = "flb-erp-last-active";
const TAB_KEY = "flb-erp-tab-open";
const USER_KEY = "flb-erp-user";

export const IDLE_TIMEOUT_MS = 30 * 60 * 1000;

export type FlbUser = { email: string; name: string };

export function setRememberMe(remember: boolean) {
  if (typeof window === "undefined") return;
  localStorage.setItem(REMEMBER_KEY, remember ? "1" : "0");
  sessionStorage.setItem(TAB_KEY, "1");
  touchSession();
}

export function isRemembered() {
  if (typeof window === "undefined") return true;
  return localStorage.getItem(REMEMBER_KEY) !== "0";
}

export function touchSession() {
  if (typeof window === "undefined") return;
  localStorage.setItem(LAST_ACTIVE_KEY, String(Date.now()));
}

export function isSessionExpired() {
  if (typeof window === "undefined") return false;
  if (!getUser()) return true;
  if (!isRemembered() && !sessionStorage.getItem(TAB_KEY)) return true;
  const last = Number(localStorage.getItem(LAST_ACTIVE_KEY) ?? 0);
  if (!last) return false;
  return Date.now() - last > IDLE_TIMEOUT_MS;
}

export function setUser(user: FlbUser) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  touchSession();
}

export function getUser(): FlbUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as FlbUser;
  } catch {
    return null;
  }
}

export async function signOutClean() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(LAST_ACTIVE_KEY);
  localStorage.removeItem(USER_KEY);
  sessionStorage.removeItem(TAB_KEY);
}
