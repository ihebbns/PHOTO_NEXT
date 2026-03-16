export const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "studiohoussem00001";
export const ADMIN_COOKIE_NAME = "admin_session";

export function isValidAdminCredentials(username, password) {
  return username === ADMIN_USERNAME && password === ADMIN_PASSWORD;
}

export function isAdminRequest(request) {
  const cookie = request.cookies.get(ADMIN_COOKIE_NAME);
  return cookie?.value === "1";
}
