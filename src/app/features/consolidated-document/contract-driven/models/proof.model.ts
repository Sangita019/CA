import type { JsonValue } from './api-response.model';

export interface ProofContext {
  readonly leadId: string;
  readonly tabName: string;
  readonly documentType: string;
  readonly relationship: string;
}

export interface FileForDoc {
  readonly content: string;
  readonly id?: string;
}

export interface BulkDocumentUploadPayload extends Omit<ProofContext, 'leadId'> {
  readonly documentDataReferenceId?: string;
  readonly files: readonly FileForDoc[];
}

export interface UploadedProof {
  readonly documentDataReferenceId: string;
  readonly files: readonly string[];
  readonly documentType: string;
  readonly relationship: string;
}

export interface FinalizeOcrRequest extends Omit<ProofContext, 'leadId'> {
  readonly documentDataReferenceId: string;
  readonly fileIds: readonly string[];
}

export interface ExtractedField {
  readonly id: string;
  readonly value: JsonValue;
  readonly confidence?: number;
}

export interface FinalizeOcrResult {
  readonly documentDataReferenceId: string;
  readonly ocrReferenceId: string;
  readonly extractedFields: readonly ExtractedField[];
}

export interface DocumentDetailsSaveRequest extends Omit<ProofContext, 'leadId'> {
  readonly documentDataReferenceId: string;
  readonly documentFieldData: Readonly<Record<string, JsonValue>>;
}

export interface TabValidationResult {
  readonly tabName: string;
  readonly validationSuccess: boolean;
  readonly formFieldErrors?: readonly { readonly id: string; readonly messages: readonly string[] }[];
}
