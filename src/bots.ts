import type { BotSignature } from './types';

export const AI_BOTS: BotSignature[] = [
  { pattern: /GPTBot/i, name: 'GPTBot', provider: 'OpenAI', category: 'ai' },
  { pattern: /ChatGPT-User/i, name: 'ChatGPT-User', provider: 'OpenAI', category: 'ai' },
  { pattern: /OAI-SearchBot/i, name: 'OAI-SearchBot', provider: 'OpenAI', category: 'ai' },
  { pattern: /ClaudeBot/i, name: 'ClaudeBot', provider: 'Anthropic', category: 'ai' },
  { pattern: /Claude-SearchBot/i, name: 'Claude-SearchBot', provider: 'Anthropic', category: 'ai' },
  { pattern: /Claude-User/i, name: 'Claude-User', provider: 'Anthropic', category: 'ai' },
  { pattern: /claude-code/i, name: 'Claude-Code', provider: 'Anthropic', category: 'ai' },
  { pattern: /anthropic-ai/i, name: 'anthropic-ai', provider: 'Anthropic', category: 'ai' },
  { pattern: /PerplexityBot/i, name: 'PerplexityBot', provider: 'Perplexity', category: 'ai' },
  { pattern: /Perplexity-User/i, name: 'Perplexity-User', provider: 'Perplexity', category: 'ai' },
  { pattern: /Google-Extended/i, name: 'Google-Extended', provider: 'Google', category: 'ai' },
  { pattern: /Google-CloudVertexBot/i, name: 'Google-CloudVertexBot', provider: 'Google', category: 'ai' },
  { pattern: /Applebot-Extended/i, name: 'Applebot-Extended', provider: 'Apple', category: 'ai' },
  { pattern: /meta-externalagent/i, name: 'meta-externalagent', provider: 'Meta', category: 'ai' },
  { pattern: /meta-externalfetcher/i, name: 'meta-externalfetcher', provider: 'Meta', category: 'ai' },
  { pattern: /FacebookBot/i, name: 'FacebookBot', provider: 'Meta', category: 'ai' },
  { pattern: /DuckAssistBot/i, name: 'DuckAssistBot', provider: 'DuckDuckGo', category: 'ai' },
  { pattern: /MistralAI-User/i, name: 'MistralAI-User', provider: 'Mistral', category: 'ai' },
  { pattern: /Bytespider/i, name: 'Bytespider', provider: 'ByteDance', category: 'ai' },
  { pattern: /cohere-ai/i, name: 'cohere-ai', provider: 'Cohere', category: 'ai' },
  { pattern: /Amazonbot/i, name: 'Amazonbot', provider: 'Amazon', category: 'ai' },
  { pattern: /PetalBot/i, name: 'PetalBot', provider: 'Huawei', category: 'ai' },
  { pattern: /Diffbot/i, name: 'Diffbot', provider: 'Diffbot', category: 'ai' },
  { pattern: /PhindBot/i, name: 'PhindBot', provider: 'Phind', category: 'ai' },
  { pattern: /YouBot/i, name: 'YouBot', provider: 'You.com', category: 'ai' },
  { pattern: /CCBot/i, name: 'CCBot', provider: 'Common Crawl', category: 'ai' },
  { pattern: /HeadlessChrome/i, name: 'HeadlessChrome', provider: 'Automated', category: 'ai' },
];

export const SEARCH_SEO_BOTS: BotSignature[] = [
  { pattern: /Googlebot/i, name: 'Googlebot', provider: 'Google', category: 'search' },
  { pattern: /AdsBot-Google/i, name: 'AdsBot-Google', provider: 'Google', category: 'search' },
  { pattern: /bingbot/i, name: 'Bingbot', provider: 'Microsoft', category: 'search' },
  { pattern: /Sogou/i, name: 'Sogou', provider: 'Sogou', category: 'search' },
  { pattern: /YandexBot/i, name: 'YandexBot', provider: 'Yandex', category: 'search' },
  { pattern: /YandexFavicons/i, name: 'YandexFavicons', provider: 'Yandex', category: 'search' },
  { pattern: /YaSearchBrowser/i, name: 'YaSearchBrowser', provider: 'Yandex', category: 'search' },
  { pattern: /YisouSpider/i, name: 'YisouSpider', provider: 'Alibaba', category: 'search' },
  { pattern: /SemrushBot/i, name: 'SemrushBot', provider: 'Semrush', category: 'seo' },
  { pattern: /AhrefsBot/i, name: 'AhrefsBot', provider: 'Ahrefs', category: 'seo' },
  { pattern: /MJ12bot/i, name: 'MJ12bot', provider: 'Majestic', category: 'seo' },
  { pattern: /Barkrowler/i, name: 'Barkrowler', provider: 'Babbar', category: 'seo' },
  { pattern: /DotBot/i, name: 'DotBot', provider: 'Moz', category: 'seo' },
  { pattern: /SeznamBot/i, name: 'SeznamBot', provider: 'Seznam', category: 'search' },
  { pattern: /SpiderLing/i, name: 'SpiderLing', provider: 'Muni.cz', category: 'seo' },
  { pattern: /BitSightBot/i, name: 'BitSightBot', provider: 'BitSight', category: 'seo' },
  { pattern: /MainSequenceBot/i, name: 'MainSequenceBot', provider: 'MainSequence', category: 'seo' },
];

export const SCRAPER_BOTS: BotSignature[] = [
  { pattern: /python-requests/i, name: 'python-requests', provider: 'Generic', category: 'scraper' },
  { pattern: /python-httpx/i, name: 'python-httpx', provider: 'Generic', category: 'scraper' },
  { pattern: /Go-http-client/i, name: 'Go-http-client', provider: 'Generic', category: 'scraper' },
  { pattern: /okhttp\//i, name: 'okhttp', provider: 'Generic', category: 'scraper' },
  { pattern: /curl\//i, name: 'curl', provider: 'Generic', category: 'scraper' },
  { pattern: /wget\//i, name: 'wget', provider: 'Generic', category: 'scraper' },
  { pattern: /Scrapy/i, name: 'Scrapy', provider: 'Generic', category: 'scraper' },
  { pattern: /BytedanceWebview/i, name: 'BytedanceWebview', provider: 'ByteDance', category: 'scraper' },
  { pattern: /HubSpot Crawler/i, name: 'HubSpot Crawler', provider: 'HubSpot', category: 'scraper' },
  { pattern: /LeadPipelineBot/i, name: 'LeadPipelineBot', provider: 'Generic', category: 'scraper' },
  { pattern: /ALittle Client/i, name: 'ALittle Client', provider: 'Generic', category: 'scraper' },
  { pattern: /Terra Cotta/i, name: 'Terra Cotta', provider: 'CeramicTeam', category: 'scraper' },
  { pattern: /FeedBot/i, name: 'FeedBot', provider: 'Generic', category: 'scraper' },
  { pattern: /LinkedInBot/i, name: 'LinkedInBot', provider: 'LinkedIn', category: 'scraper' },
  { pattern: /Jetpack/i, name: 'Jetpack', provider: 'WordPress', category: 'scraper' },
  { pattern: /Chrome Privacy Preserving Prefetch Proxy/i, name: 'ChromePrefetchProxy', provider: 'Google', category: 'scraper' },
  { pattern: /Palo Alto Networks/i, name: 'PaloAltoScanner', provider: 'PaloAlto', category: 'scraper' },
  { pattern: /Security-Audit/i, name: 'SecurityAudit', provider: 'Generic', category: 'scraper' },
  { pattern: /SecurityScanner/i, name: 'SecurityScanner', provider: 'Generic', category: 'scraper' },
  { pattern: /visionheight\.com/i, name: 'VisionHeight', provider: 'VisionHeight', category: 'scraper' },
];

export const ALL_BOT_SIGNATURES: BotSignature[] = [
  ...AI_BOTS,
  ...SEARCH_SEO_BOTS,
  ...SCRAPER_BOTS,
];

/** AI-only signatures (for lightweight middleware that only cares about AI bots) */
export const AI_BOT_SIGNATURES: BotSignature[] = AI_BOTS;

export function detectBot(ua: string): BotSignature | null {
  return ALL_BOT_SIGNATURES.find((b) => b.pattern.test(ua)) ?? null;
}
