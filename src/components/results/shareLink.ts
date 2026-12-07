import { isPersonalityCode } from "../../content/assessment/personalities";
import { routePaths } from "../../app/routePaths";
import type { PersonalityCode } from "../../domain/assessment/types";

/** Return only a configured, public HTTPS landing URL; never infer one from localhost. */
export function publicLandingUrl(configured: string | undefined): string | null {
  if (!configured) return null;
  try {
    const url = new URL(configured);
    const host = url.hostname.toLowerCase();
    if (
      url.protocol !== "https:" || url.username || url.password ||
      host === "localhost" || host.endsWith(".localhost") ||
      host.endsWith(".local") || host.endsWith(".test") ||
      host.endsWith(".internal") || host.endsWith(".lan") ||
      host.endsWith(".example") || host === "example.com" ||
      !host.includes(".") || host.includes(":") ||
      host === "0.0.0.0" ||
      /^(?:127\.|10\.|192\.168\.|169\.254\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(host) ||
      host === "::1" || host === "[::1]"
    ) return null;
    url.search = "";
    url.hash = "#/";
    return url.toString();
  } catch {
    return null;
  }
}

/** Keep the deployment base path and share only the personality code in the hash route. */
export function publicPersonalityUrl(configured: string | undefined, code: PersonalityCode): string | null {
  const landing = publicLandingUrl(configured);
  if (!landing || !isPersonalityCode(code)) return null;
  const url = new URL(landing);
  url.hash = `#${routePaths.sharedPersonality(code)}`;
  return url.toString();
}
