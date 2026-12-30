import type { Platform } from './platform';

const MATCH_ID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Match ids are UUIDs on the backend. */
export const isMatchId = (id: string | undefined): id is string => !!id && MATCH_ID.test(id);

/**
 * Opens the match in the installed app. The page's own https URL can't be used:
 * browsers don't hand a same-site link over to the app. On Android the intent
 * form lets the browser fall back to Google Play when the app is missing.
 */
export function openInAppHref(id: string, platform: Platform): string {
  return platform === 'android'
    ? `intent://match/${id}#Intent;scheme=futs;package=app.futs;end`
    : `futs://match/${id}`;
}
