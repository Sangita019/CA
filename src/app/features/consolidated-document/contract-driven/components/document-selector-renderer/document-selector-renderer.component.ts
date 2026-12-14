import { ChangeDetectionStrategy, Component, Input, OnChanges } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApplicableDocumentSelectorComponent } from '../../../components/applicable-document-selector/applicable-document-selector.component';
import type { ConsolidatedDocumentOption } from '../../../models/consolidated-document.models';
import type { ContractField } from '../../models/category-contract.model';

@Component({
  selector: 'ca-document-selector-renderer',
  standalone: true,
  imports: [ReactiveFormsModule, ApplicableDocumentSelectorComponent],
  templateUrl: './document-selector-renderer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DocumentSelectorRendererComponent implements OnChanges {
  @Input({ required: true }) field!: ContractField;
  @Input({ required: true }) documents: readonly ConsolidatedDocumentOption[] = [];
  @Input({ required: true }) control!: FormControl<string | null>;
  @Input() unavailableDocumentIds: ReadonlySet<string> = new Set();
  @Input() unavailableDocumentMessages: ReadonlyMap<string, string> = new Map();

  ngOnChanges(): void {
    if (!this.control || !this.field) return;
    this.control.setValidators([
      ...(this.field.isMandatory ? [Validators.required] : []),
      control => control.value === null || (
        this.documents.some(doc => doc.id === control.value) &&
        !this.unavailableDocumentIds.has(control.value)
      ) ? null : { unavailableDocument: true }
    ]);
    if (this.field.isDisabled || this.field.isReadOnly) {
      this.control.disable({ emitEvent: false });
    } else {
      this.control.enable({ emitEvent: false });
    }
    this.control.updateValueAndValidity({ emitEvent: false });
  }
}
