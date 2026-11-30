/*
 * Where Jim's shared account center is, and this site's id in it. The protocol and the client live in jim-learn
 * (https://github.com/linjiejim/jim-learn): passwords are only typed on the account center; this site sends the
 * visitor there, gets a one-time code back and exchanges it (with its PKCE verifier) for a session of its own.
 */

let accountBaseOverride: string | null = null

/** Tests point the client at an in-memory account service (pass "" to disable). */
export function setAccountBaseForTest(url: string | null) {
  accountBaseOverride = url
}

export function getAccountBase(): string {
  if (accountBaseOverride !== null) return accountBaseOverride.replace(/\/+$/, "")
  const configured = (import.meta.env.VITE_ACCOUNT_BASE as string | undefined)?.trim()
  if (configured) return configured.replace(/\/+$/, "")
  // `npm run dev` talks to `npm run dev:account`. In tests, and in production builds without
  // VITE_ACCOUNT_BASE, sign-in is off and the site stays local-only.
  if (import.meta.env.DEV && import.meta.env.MODE !== "test") return "http://127.0.0.1:8787"
  return ""
}

/** This site's id in the account center's registry (jim-learn's courses.ts). */
export function getAppId(): string {
  return (import.meta.env.VITE_ACCOUNT_APP as string | undefined)?.trim() || "ohmwork"
}

export function isSyncEnabled(): boolean {
  return getAccountBase().length > 0
}

export function accountCenterUrl(): string {
  return `${getAccountBase()}/`
}
