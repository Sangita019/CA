import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import type { Observable } from 'rxjs';
import type { IDataFlows, IFormField } from 'src/app/nri/workflow/models/contract.model';
import type { IContractCompValue } from 'src/app/nri/workflow/models/contract-comp-value.model';
import type { DO_CONTRACT } from 'src/app/nri/workflow/models/constants/contract.constant';
import { ConsolidatedDynamicRendererComponent } from '../consolidated-dynamic-renderer/consolidated-dynamic-renderer.component';
import { ConsolidatedRouteContextService, type ConsolidatedRouteContext } from '../../services/consolidated-route-context.service';

@Component({
  selector: 'ca-contextual-dynamic-renderer',
  standalone: true,
  imports: [ConsolidatedDynamicRendererComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ca-consolidated-dynamic-renderer
      [formField]="formField()"
      [dataFlows]="dataFlows()"
      [do$]="do$()"
      (valueEvent)="valueEvent.emit($event)" />
  `,
  viewProviders: [{
    provide: ActivatedRoute,
    useFactory: () => new ConsolidatedRouteContextService(
      inject(ContextualDynamicRendererComponent).context()
    )
  }]
})
export class ContextualDynamicRendererComponent {
  // Recreate this wrapper whenever the lead or category changes.
  readonly context = input.required<ConsolidatedRouteContext>();
  readonly formField = input.required<IFormField>();
  readonly dataFlows = input<IDataFlows>();
  readonly do$ = input.required<Observable<DO_CONTRACT>>();
  readonly valueEvent = output<IContractCompValue>();
}
