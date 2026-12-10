import { Observable } from 'rxjs';

/** Structural boundary: existing application services satisfy these signatures. */
export interface ConsolidatedLiveContext {
  readonly leadId: string;
  readonly isStepEditable: boolean;
  readonly tabsService: { getTabs(leadId: string): Observable<unknown> };
  readonly contractService: {
    getTabContract(leadId: string, tabId: string, isStepEditable: boolean): Observable<unknown>;
  };
}

export interface LiveCategory {
  readonly id: string;
  readonly label: string;
  readonly enabled: boolean;
  readonly valid: boolean;
  readonly order: number;
}
