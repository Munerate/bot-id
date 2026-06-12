import type { CfEdgeSnapshot, CfBotManagementSnapshot } from './types';

/**
 * Reads Cloudflare Workers / Pages `request.cf` into a plain JSON-safe object.
 * No dependency on @cloudflare/workers-types — uses structural checks only.
 */
export function extractCfEdgeSnapshot(request: Request): CfEdgeSnapshot | undefined {
  const raw = (request as Request & { cf?: Record<string, unknown> }).cf;
  if (!raw || typeof raw !== 'object') return undefined;

  const out: CfEdgeSnapshot = {};

  if (typeof raw.asn === 'number' && Number.isFinite(raw.asn)) {
    out.asn = raw.asn;
  } else if (typeof raw.asn === 'string' && /^\d+$/.test(raw.asn)) {
    out.asn = Number(raw.asn);
  }
  if (typeof raw.asOrganization === 'string' && raw.asOrganization.length > 0) {
    out.asOrganization = raw.asOrganization;
  }
  if (typeof raw.httpProtocol === 'string' && raw.httpProtocol.length > 0) {
    out.httpProtocol = raw.httpProtocol;
  }
  if (typeof raw.tlsVersion === 'string' && raw.tlsVersion.length > 0) {
    out.tlsVersion = raw.tlsVersion;
  }
  if (typeof raw.tlsCipher === 'string' && raw.tlsCipher.length > 0) {
    out.tlsCipher = raw.tlsCipher;
  }
  if (typeof raw.colo === 'string' && raw.colo.length > 0) {
    out.colo = raw.colo;
  }
  if (typeof raw.country === 'string' && raw.country.length > 0) {
    out.country = raw.country;
  }

  const bm = raw.botManagement as Record<string, unknown> | null | undefined;
  if (bm === null) {
    out.botManagement = null;
  } else if (bm && typeof bm === 'object') {
    const b = bm;
    const snap: CfBotManagementSnapshot = {};
    if (typeof b.score === 'number' && Number.isFinite(b.score)) {
      snap.score = Math.round(b.score);
    }
    if (typeof b.verifiedBot === 'boolean') snap.verifiedBot = b.verifiedBot;
    if (typeof b.staticResource === 'boolean') snap.staticResource = b.staticResource;
    if (Array.isArray(b.detectionIds)) {
      const ids = b.detectionIds.filter(
        (x): x is number => typeof x === 'number' && Number.isFinite(x)
      );
      if (ids.length) snap.detectionIds = ids.slice(0, 32);
    }
    if (Object.keys(snap).length > 0) out.botManagement = snap;
  }

  return Object.keys(out).length > 0 ? out : undefined;
}
