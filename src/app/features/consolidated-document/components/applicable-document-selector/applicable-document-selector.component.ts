import { ChangeDetectionStrategy, Component, DestroyRef, Input, computed, forwardRef, inject, input, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable, Subscription } from 'rxjs';
// Host application dependencies: adjust these paths in das-frontend.
import type { IFormField } from 'src/app/nri/workflow/models/contract.model';
import type { IContractCompValue } from 'src/app/nri/workflow/models/contract-comp-value.model';
import { DO_CONTRACT } from 'src/app/nri/workflow/models/constants/contract.constant';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { ConsolidatedDocumentOption } from '../../models/consolidated-document.models';

@Component({
  selector: 'ca-applicable-document-selector',
  standalone: true,
  imports: [MatCardModule, MatChipsModule],
  templateUrl: './applicable-document-selector.component.html',
  styleUrl: './applicable-document-selector.component.scss',
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ApplicableDocumentSelectorComponent),
    multi: true
  }],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ApplicableDocumentSelectorComponent implements ControlValueAccessor {
  readonly suppliedDocuments = input<readonly ConsolidatedDocumentOption[] | undefined>(undefined, { alias: 'documents' });
  private readonly contractField = signal<IFormField | null>(null);
  private readonly contractDisabled = signal(false);
  private readonly destroyRef = inject(DestroyRef);
  private commandSubscription?: Subscription;

  readonly documents = computed<readonly ConsolidatedDocumentOption[]>(() =>
    this.suppliedDocuments() ??
    (this.contractField()?.documentUpload?.documentDetails.documentsAccepted ?? [])
      .filter(document => document.isApplicable)
      .map(document => ({
        id: document.value,
        label: document.label,
        required: document.isFileUploadRequired
      }))
  );

  @Input() set formField(field: IFormField) {
    this.contractField.set(field);
    this.contractDisabled.set(field.isDisabled || field.isReadOnly);
    const selected = this.selectedDocumentId();
    if (selected !== null && !this.documents().some(document => document.id === selected)) {
      this.writeValue(null);
    }
  }

  @Input() set do$(commands: Observable<DO_CONTRACT>) {
    this.commandSubscription?.unsubscribe();
    this.commandSubscription = commands
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(command => this.handleContractCommand(command));
  }

  readonly valueEvent = output<IContractCompValue>();
  readonly unavailableDocumentIds = input<ReadonlySet<string>>(new Set<string>());
  readonly unavailableDocumentMessages = input<ReadonlyMap<string, string>>(new Map<string, string>());
  readonly documentSelected = output<string>();
  readonly selectedDocumentId = signal<string | null>(null);
  private readonly formDisabled = signal(false);
  readonly disabled = computed(() => this.formDisabled() || this.contractDisabled());

  private onChange: (value: string | null) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  writeValue(value: string | null): void {
    this.selectedDocumentId.set(value);
  }

  registerOnChange(fn: (value: string | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }

  onDocumentChange(documentId: string): void {
    if (this.disabled() || this.unavailableDocumentIds().has(documentId) ||
        !this.documents().some(document => document.id === documentId)) return;
    this.selectedDocumentId.set(documentId);
    this.onChange(documentId);
    this.onTouched();
    this.documentSelected.emit(documentId);
    if (this.contractField()) this.emitContractValue();
  }

  private handleContractCommand(command: DO_CONTRACT): void {
    switch (command) {
      case DO_CONTRACT.RESET:
        this.writeValue(null);
        this.onChange(null);
        this.emitContractValue();
        break;
      case DO_CONTRACT.VALIDATE:
        this.onTouched();
        this.emitContractValue();
        break;
      case DO_CONTRACT.EDIT:
        this.contractDisabled.set(this.contractField()?.isReadOnly ?? false);
        break;
      case DO_CONTRACT.DISABLE:
        this.contractDisabled.set(true);
        break;
    }
  }

  private emitContractValue(): void {
    const value = this.selectedDocumentId();
    const valid = value === null
      ? !this.contractField()?.isMandatory
      : this.documents().some(document => document.id === value) &&
        !this.unavailableDocumentIds().has(value);
    // This event represents selection validity, not upload or OCR completion.
    this.valueEvent.emit({ value, valid });
  }
}