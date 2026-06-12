export type BotCategory = 'ai' | 'search' | 'seo' | 'scraper' | 'vuln_scan';

export type Confidence = 'confirmed' | 'likely' | 'suspected';

export type BotSignature = {
  pattern: RegExp;
  name: string;
  provider: string;
  category: BotCategory;
};

/** Subset of Enterprise Bot Management fields exposed on `request.cf.botManagement`. */
export type CfBotManagementSnapshot = {
  score?: number;
  verifiedBot?: boolean;
  staticResource?: boolean;
  detectionIds?: number[];
};

/** Cloudflare edge metadata from `request.cf` (Workers / Pages). */
export type CfEdgeSnapshot = {
  asn?: number;
  asOrganization?: string;
  httpProtocol?: string;
  tlsVersion?: string;
  tlsCipher?: string;
  colo?: string;
  /** Same as CF-IPCountry when present on cf object */
  country?: string;
  botManagement?: CfBotManagementSnapshot | null;
};

export type BotIdConfig = {
  /** Your site identifier -- typically your domain, e.g. "yourdomain.com" */
  siteId: string;
  /** API URL -- e.g. "https://your-api.example.com" */
  apiEndpoint: string;
  /** Site tag from your install guide (pub_xxx). Safe to use in code. */
  siteTag?: string;
  /** Block vulnerability scan probes with an immediate 403 (default: true) */
  blockVulnScans?: boolean;
  /** Detect AI referrals (ChatGPT, Claude, Perplexity, etc.) via Referer header and UTM params (default: true) */
  detectReferrals?: boolean;
  /**
   * When true, middleware never returns 403 — events are still sent with blocked: false.
   * Use on Cloudflare Pages when zone-level bot / WAF blocking should apply without short-circuiting.
   */
  observeOnly?: boolean;
};
