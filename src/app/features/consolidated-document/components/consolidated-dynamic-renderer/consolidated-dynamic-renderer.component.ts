import { ChangeDetectionStrategy, Component, effect, input, output, viewChild, ViewContainerRef } from '@angular/core';
import { Observable } from 'rxjs';
import { ComponentType } from 'src/app/nri/workflow/constants/component-type.constant';
import { DynamicRendererComponent } from 'src/app/nri/workflow/dynamic-renderer/dynamic-renderer.component';
import type { IDataFlows, IFormField } from 'src/app/nri/workflow/models/contract.model';
import type { IContractCompValue } from 'src/app/nri/workflow/models/contract-comp-value.model';
import type { DO_CONTRACT } from 'src/app/nri/workflow/models/constants/contract.constant';
import { ConsolidatedContractCompTypeMap } from '../../constants/consolidated-contract-comp-mapper.constant';

@Component({
  selector: 'ca-consolidated-dynamic-renderer',
  standalone: true,
  imports: [DynamicRendererComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (formField().type === fileUploadType) {
      <ng-container #host />
    } @else {
      <app-dynamic-renderer
        [formField]="formField()"
        [dataFlows]="dataFlows()"
        [do$]="do$()"
        (valueEvent)="valueEvent.emit($event)" />
    }
  `
})
export class ConsolidatedDynamicRendererComponent {
  readonly formField = input.required<IFormField>();
  readonly dataFlows = input<IDataFlows>();
  readonly do$ = input.required<Observable<DO_CONTRACT>>();
  readonly valueEvent = output<IContractCompValue>();
  readonly fileUploadType = ComponentType.FILE_UPLOAD;
  private readonly host = viewChild('host', { read: ViewContainerRef });

  constructor() {
    effect(onCleanup => {
      const host = this.host();
      const field = this.formField();
      const commands = this.do$();
      if (!host || field.type !== this.fileUploadType) return;
      const ref = host.createComponent(ConsolidatedContractCompTypeMap[ComponentType.FILE_UPLOAD]);
      ref.setInput('formField', field);
      ref.setInput('do$', commands);
      const subscription = ref.instance.valueEvent.subscribe(value => this.valueEvent.emit(value));
      onCleanup(() => {
        subscription.unsubscribe();
        if (!ref.hostView.destroyed) ref.destroy();
      });
    });
  }
}
