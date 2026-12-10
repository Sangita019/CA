import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { ConsolidatedLiveContext } from '../models/consolidated-tab-state.model';
import { mapLiveCategories, mapLiveDocuments } from '../adapters/consolidated-tab.adapter';

@Injectable()
export class ConsolidatedTabLoaderService {
  loadTabs(context: ConsolidatedLiveContext) {
    return context.tabsService.getTabs(context.leadId).pipe(map(mapLiveCategories));
  }

  loadContract(context: ConsolidatedLiveContext, tabId: string) {
    return context.contractService.getTabContract(context.leadId, tabId, context.isStepEditable)
      .pipe(map(response => mapLiveDocuments(response, tabId)));
  }
}
