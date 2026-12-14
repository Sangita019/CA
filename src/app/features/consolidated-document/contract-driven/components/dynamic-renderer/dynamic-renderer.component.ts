import { ChangeDetectionStrategy, Component, Input, OnChanges, ViewContainerRef, inject, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { resolveContractComponent } from '../../constants/contract-comp-mapper.constant';
import type { ContractField } from '../../models/category-contract.model';
import type { ConsolidatedDocumentOption } from '../../../models/consolidated-document.models';

@Component({
  selector: 'ca-dynamic-renderer',
  standalone: true,
  template: '@if (unsupported()) { <p role="alert">Unsupported document contract.</p> }',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DynamicRendererComponent implements OnChanges {
  @Input({ required: true }) field!: ContractField;
  @Input({ required: true }) documents: readonly ConsolidatedDocumentOption[] = [];
  @Input({ required: true }) control!: FormControl<string | null>;
  @Input() unavailableDocumentIds: ReadonlySet<string> = new Set();
  @Input() unavailableDocumentMessages: ReadonlyMap<string, string> = new Map();

  private readonly container = inject(ViewContainerRef);
  private rendered?: ReturnType<ViewContainerRef['createComponent']>;
  readonly unsupported = signal(false);

  ngOnChanges(): void {
    const component = resolveContractComponent(this.field.type);
    const details = this.field.documentUpload?.documentDetails;
    if (!component || details?.minDocumentsToUpload !== 1 || details?.maxDocumentsToUpload !== 1) {
      this.container.clear();
      this.rendered = undefined;
      this.unsupported.set(true);
      this.control.setErrors({ unsupportedContract: true });
      return;
    }
    this.unsupported.set(false);
    if (!this.rendered) this.rendered = this.container.createComponent(component);
    this.rendered.setInput('field', this.field);
    this.rendered.setInput('documents', this.documents);
    this.rendered.setInput('control', this.control);
    this.rendered.setInput('unavailableDocumentIds', this.unavailableDocumentIds);
    this.rendered.setInput('unavailableDocumentMessages', this.unavailableDocumentMessages);
  }
}
