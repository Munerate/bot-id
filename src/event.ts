import type { BotIdConfig, BotSignature } from './types';
import { extractCfEdgeSnapshot } from './cf-snapshot';

export function buildPayload(
  request: Request,
  config: BotIdConfig,
  pathname: string,
  isBlocked: boolean,
  bot?: BotSignature | null
): Record<string, unknown> {
  const withReferrals = config.detectReferrals !== false;
  const url = new URL(request.url);
  const cf = extractCfEdgeSnapshot(request);
  const ua = request.headers.get('user-agent') ?? '';

  const payload: Record<string, unknown> = {
    site_id: config.siteId,
    ua,
    category: bot?.category ?? null,
    bot_name: bot?.name ?? null,
    provider: bot?.provider ?? null,
    accept: request.headers.get('accept') ?? '',
    url: pathname,
    country:
      request.headers.get('cf-ipcountry') ??
      request.headers.get('cloudfront-viewer-country') ??
      cf?.country ??
      'unknown',
    blocked: isBlocked,
    referer: withReferrals ? request.headers.get('referer') ?? undefined : undefined,
    utm_source: withReferrals ? url.searchParams.get('utm_source') ?? undefined : undefined,
    headers: {
      sec_fetch_site: request.headers.get('sec-fetch-site') ?? undefined,
      sec_fetch_mode: request.headers.get('sec-fetch-mode') ?? undefined,
      sec_fetch_dest: request.headers.get('sec-fetch-dest') ?? undefined,
      cookie: request.headers.has('cookie') ? 'yes' : 'no',
      h_count: (() => {
        let n = 0;
        request.headers.forEach(() => n++);
        return n;
      })(),
      sec_ch_ua: request.headers.get('sec-ch-ua') ?? undefined,
      asn: request.headers.get('cloudfront-viewer-asn') ?? undefined,
    },
  };

  if (cf) payload.cf = cf;
  return payload;
}

export function buildHeaders(key: string | undefined): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (key) headers['x-api-key'] = key;
  return headers;
}

export function getDetectUrl(config: BotIdConfig): string {
  return config.apiEndpoint.replace(/\/+$/, '') + '/api/detect';
}

export function getEventsUrl(config: BotIdConfig): string {
  return config.apiEndpoint.replace(/\/+$/, '') + '/api/events';
}

export function sendDetectEvent(
  config: BotIdConfig,
  payload: Record<string, unknown>,
  key: string | undefined
): Promise<Response> {
  return fetch(getDetectUrl(config), {
    method: 'POST',
    headers: buildHeaders(key),
    body: JSON.stringify(payload),
  }).catch(() => new Response(null, { status: 0 }));
}

export function sendVerificationEvent(
  config: BotIdConfig,
  key: string,
  verifySecret: string,
  pathname: string
): Promise<Response> {
  return fetch(getEventsUrl(config), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': key },
    body: JSON.stringify({
      type: 'site_verification',
      site_id: config.siteId,
      api_key: key,
      verify_secret: verifySecret,
      url: pathname,
      timestamp: new Date().toISOString(),
    }),
  }).catch(() => new Response(null, { status: 0 }));
}
