import { convertToParamMap, type ParamMap } from '@angular/router';
import { of, type Observable } from 'rxjs';

export interface ConsolidatedRouteContext {
  readonly leadId: string;
  readonly tabId: string;
  readonly leadParamKey: string;
  readonly tabParamKey: string;
}

/** Minimal route contract for legacy consumers that only read paramMap. */
export class ConsolidatedRouteContextService {
  readonly paramMap: Observable<ParamMap>;

  constructor(context: ConsolidatedRouteContext) {
    const { leadId, tabId, leadParamKey, tabParamKey } = context;
    if (!leadId.trim() || !tabId.trim() || !leadParamKey.trim() ||
        !tabParamKey.trim() || leadParamKey === tabParamKey ||
        [leadParamKey, tabParamKey].some(key =>
          ['__proto__', 'constructor', 'prototype'].includes(key))) {
      throw new Error('Invalid consolidated route context');
    }
    this.paramMap = of(convertToParamMap({
      [leadParamKey]: leadId,
      [tabParamKey]: tabId
    }));
  }
}
