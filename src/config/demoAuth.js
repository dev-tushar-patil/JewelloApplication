/**
 * ⚠️ DEMO-ONLY CREDENTIALS — TEMPORARY.
 *
 * These values exist purely so the client demonstration can show a sign-in
 * flow without a backend. They are shipped inside the client bundle and are
 * therefore NOT secret and NOT real authentication.
 *
 * Before any production release, delete this file and replace `verifyDemoLogin`
 * with a call to a real authentication service.
 */
export const DEMO_CREDENTIALS = {
  username: 'Tushar Patil',
  password: '9011059088',
};

export function verifyDemoLogin(username, password) {
  const u = username.trim().replace(/\s+/g, ' ').toLowerCase();
  return (
    u === DEMO_CREDENTIALS.username.toLowerCase() &&
    password.trim() === DEMO_CREDENTIALS.password
  );
}
