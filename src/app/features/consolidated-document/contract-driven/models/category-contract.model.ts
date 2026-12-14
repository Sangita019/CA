import type { ApiResponse, JsonValue } from './api-response.model';

export interface CategoryTab {
  readonly id: string;
  readonly header: string;
  readonly order: number;
  readonly isEnabled: boolean;
  readonly isMandatory: boolean;
  readonly isValid: boolean;
}

export type CategoryListResponse = ApiResponse<{ readonly tabs: readonly CategoryTab[] }>;

export interface DocumentReference {
  readonly uploadedTabName?: string;
  readonly documentDataReferenceId: string;
}

export interface DocumentOption {
  readonly order: number;
  readonly label: string;
  readonly value: string;
  readonly isApplicable: boolean;
  readonly isReusable: boolean;
  readonly isRecommendable: boolean;
  readonly isFileUploadRequired: boolean;
  readonly isFileUploadOptional: boolean;
  readonly uploadedDocumentReference?: DocumentReference;
}

export interface DocumentSelectionContract {
  readonly documentsAccepted: readonly DocumentOption[];
  readonly minDocumentsToUpload: number;
  readonly maxDocumentsToUpload: number;
}

export interface ContractField {
  readonly id: string;
  readonly order: number;
  readonly label: string;
  readonly type: string;
  readonly isMandatory: boolean;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly isPrefilled: boolean;
  readonly isDataFlowLinked: boolean;
  readonly isFileUploadOptional: boolean;
  readonly requestPayload: {
    readonly requestType: 'STRING' | 'OBJECT' | 'FORM_DATA' | 'DATE';
    readonly requestField: string;
  };
  readonly prefill?: Readonly<Record<string, JsonValue>>;
  readonly documentUpload?: { readonly documentDetails: DocumentSelectionContract };
}

export interface CategoryContract {
  readonly tabName: string;
  readonly isFirstTimeLoad: boolean;
  readonly formFields: readonly ContractField[];
  readonly dataFlow?: { readonly flows: readonly {
    readonly refFieldId: string;
    readonly refValue: string;
    readonly formFields: readonly ContractField[];
  }[] };
}

export type CategoryContractResponse = ApiResponse<{ readonly content: CategoryContract }>;
