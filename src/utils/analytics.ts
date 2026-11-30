export type NavTabName = 'map' | 'quiz' | 'conquer_bangladesh';
export type TerritoryTier = 'division' | 'district' | 'upazila';

export type AnalyticsParamValue = string | number | boolean | undefined;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, AnalyticsParamValue>
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  if (!params) {
    window.gtag('event', eventName);
    return;
  }

  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      cleanParams[key] = value;
    }
  }

  window.gtag('event', eventName, cleanParams);
}

export function trackNavTabClick(tabName: NavTabName): void {
  trackEvent('nav_tab_click', {
    tab_name: tabName,
  });
}

export function trackConquestAttempt(params: {
  territoryType: TerritoryTier;
  territoryId: string;
  territoryName: string;
  attemptNumber: number;
  totalQuestions: number;
}): void {
  trackEvent('conquest_attempt', {
    territory_type: params.territoryType,
    territory_id: params.territoryId,
    territory_name: params.territoryName,
    attempt_number: params.attemptNumber,
    is_first_attempt: params.attemptNumber === 1,
    total_questions: params.totalQuestions,
  });
}

export function trackConquestComplete(params: {
  territoryType: TerritoryTier;
  territoryId: string;
  territoryName: string;
  attemptsToConquer: number;
  isFirstConquest: boolean;
  score: number;
  totalQuestions: number;
  timeSec: number;
  conqueredDivisionsCount: number;
  conqueredDistrictsCount: number;
  conqueredUpazilasCount: number;
  totalConqueredCount: number;
}): void {
  trackEvent('conquest_complete', {
    territory_type: params.territoryType,
    territory_id: params.territoryId,
    territory_name: params.territoryName,
    attempts_to_conquer: params.attemptsToConquer,
    is_first_conquest: params.isFirstConquest,
    score: params.score,
    total_questions: params.totalQuestions,
    accuracy_pct: 100,
    time_sec: params.timeSec,
    conquered_divisions_count: params.conqueredDivisionsCount,
    conquered_districts_count: params.conqueredDistrictsCount,
    conquered_upazilas_count: params.conqueredUpazilasCount,
    total_conquered_count: params.totalConqueredCount,
  });
}

export function trackConquestFail(params: {
  territoryType: TerritoryTier;
  territoryId: string;
  territoryName: string;
  attemptNumber: number;
  score: number;
  totalQuestions: number;
  timeSec: number;
  timedOut: boolean;
}): void {
  const accuracyPct = Math.round(
    (params.score / Math.max(1, params.totalQuestions)) * 100
  );
  trackEvent('conquest_fail', {
    territory_type: params.territoryType,
    territory_id: params.territoryId,
    territory_name: params.territoryName,
    attempt_number: params.attemptNumber,
    score: params.score,
    total_questions: params.totalQuestions,
    accuracy_pct: accuracyPct,
    time_sec: params.timeSec,
    timed_out: params.timedOut,
  });
}
