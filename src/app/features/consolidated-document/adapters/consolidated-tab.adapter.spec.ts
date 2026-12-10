import { mapLiveCategories, mapLiveDocuments } from './consolidated-tab.adapter';

describe('Consolidated tab adapter', () => {
  it('preserves backend IDs and order', () => {
    const tabs = mapLiveCategories({ success: true, body: { tabs: [
      { id: 'B', header: 'Second', order: 2, isEnabled: false, isValid: false },
      { id: 'A', header: 'First', order: 1, isEnabled: true, isValid: true }
    ] } });
    expect(tabs.map(tab => tab.id)).toEqual(['A', 'B']);
    expect(tabs[1].enabled).toBeFalse();
  });

  it('rejects unsuccessful responses', () => {
    expect(() => mapLiveCategories({ success: false })).toThrow();
  });

  it('rejects a mismatched contract', () => {
    expect(() => mapLiveDocuments({ success: true, body: { content: { tabName: 'B' } } }, 'A')).toThrow();
  });
});
