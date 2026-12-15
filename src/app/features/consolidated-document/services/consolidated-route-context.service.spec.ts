import { ConsolidatedRouteContextService } from './consolidated-route-context.service';

describe('ConsolidatedRouteContextService', () => {
  const context = {
    leadId: 'TEST-LEAD',
    tabId: 'ENTITY_POI',
    leadParamKey: 'leadId',
    tabParamKey: 'testTabId'
  };

  it('supplies parameters synchronously to late subscribers', () => {
    const service = new ConsolidatedRouteContextService(context);
    let tab: string | null = null;
    service.paramMap.subscribe(params => {
      expect(params.get(context.leadParamKey)).toBe(context.leadId);
      tab = params.get(context.tabParamKey);
    });
    expect(tab).toBe(context.tabId);
  });

  it('isolates category contexts', () => {
    const first = new ConsolidatedRouteContextService(context);
    const second = new ConsolidatedRouteContextService({ ...context, tabId: 'PAN' });
    first.paramMap.subscribe(params => expect(params.get(context.tabParamKey)).toBe('ENTITY_POI'));
    second.paramMap.subscribe(params => expect(params.get(context.tabParamKey)).toBe('PAN'));
  });

  it('rejects missing identifiers and conflicting parameter keys', () => {
    expect(() => new ConsolidatedRouteContextService({ ...context, tabId: '' })).toThrow();
    expect(() => new ConsolidatedRouteContextService({
      ...context, tabParamKey: context.leadParamKey
    })).toThrow();
  });
});
