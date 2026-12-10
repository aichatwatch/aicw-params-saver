/**
 * Storage backends in priority order
 * Examples: 'localStorage', 'cookie|localStorage', 'cookie|localStorage|sessionStorage'
 *
 * 'none' stores nothing in the browser. The script then uses only the
 * params in the address of the current page, and the decorated internal
 * links carry them to the next page.
 */
export type StorageType = 'localStorage' | 'sessionStorage' | 'cookie' | 'none';
export type StorageConfig = StorageType | StorageType[] | string;

/**
 * Captured parameter data
 */
export interface ParamData {
  /** Key-value pairs of captured parameters */
  params: Record<string, string>;
  /** Timestamp when first captured (Unix ms) */
  timestamp: number;
}

/**
 * Main configuration
 */
export interface ParamsSaverConfig {
  /** Enable console debug logging */
  debug: boolean;

  /**
   * Parameters to capture (uses startsWith matching)
   * @example ['utm_'] - captures utm_source, utm_medium, utm_campaign, etc.
   * @example ['utm_', 'gclid', 'fbclid'] - captures all utm_* plus gclid and fbclid
   */
  params: string[];

  /**
   * Storage backend(s) with fallback support
   * @example 'localStorage'
   * @example 'cookie|localStorage' - try cookie first, fallback to localStorage
   * @example 'none' - store nothing, use only the params of the current page
   */
  storage: StorageConfig;

  /** TTL for stored data in days (0 = never expires) */
  ttl: number;

  /**
   * Allowed domains for link decoration (supports wildcards)
   * Empty array = current domain only
   * First domain also used as cookie domain when storage includes 'cookie'
   * @example ['example.com', '*.example.com', 'partner.com']
   */
  allowedDomains: string[];

  /**
   * Patterns to EXCLUDE from decoration (supports wildcards)
   * @example ['*.exe', '*.pdf', '*logout*']
   */
  excludePatterns: string[];

  /**
   * Merge params from multiple visits into pipe-separated values
   * When false (default): Pure first-touch - keep original params forever
   * When true: Attribution journey - "google|facebook|medium" tracks visit sources
   */
  mergeParams: boolean;

  /** Called when params are captured. Receives params and whether it's first touch */
  onCapture?: (params: Record<string, string>, isFirstTouch: boolean) => void;
}

/**
 * Public API
 */
export interface ParamsSaverAPI {
  /** Initialize with configuration */
  init(config?: Partial<ParamsSaverConfig>): void;

  /** Get all stored params */
  getParams(): Record<string, string>;

  /** Get a specific param value */
  getParam(name: string): string | null;

  /** Clear all stored data */
  clear(): void;
}
