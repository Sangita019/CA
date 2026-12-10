import { ConsolidatedDocumentOption } from '../models/consolidated-document.models';
import { LiveCategory } from '../models/consolidated-tab-state.model';

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Invalid response object');
  }
  return value as Record<string, unknown>;
}

function array(value: unknown): readonly unknown[] {
  if (!Array.isArray(value)) throw new Error('Invalid response list');
  return value;
}

function string(value: unknown): string {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Invalid response text');
  return value;
}

function flag(value: unknown): boolean {
  if (typeof value !== 'boolean') throw new Error('Invalid response flag');
  return value;
}

function body(response: unknown): Record<string, unknown> {
  const envelope = record(response);
  if (envelope['success'] !== true) throw new Error('Request unsuccessful');
  return record(envelope['body']);
}

export function mapLiveCategories(response: unknown): readonly LiveCategory[] {
  const categories = array(body(response)['tabs']).map(value => {
    const tab = record(value);
    const order = tab['order'];
    if (typeof order !== 'number' || !Number.isFinite(order)) throw new Error('Invalid tab order');
    return {
      id: string(tab['id']), label: string(tab['header']), order,
      enabled: flag(tab['isEnabled']), valid: flag(tab['isValid'])
    };
  });
  if (new Set(categories.map(tab => tab.id)).size !== categories.length) {
    throw new Error('Duplicate tab ID');
  }
  return categories.sort((a, b) => a.order - b.order);
}

export function mapLiveDocuments(response: unknown, tabId: string): ConsolidatedDocumentOption[] {
  const content = record(body(response)['content']);
  if (content['tabName'] !== tabId) throw new Error('Unexpected tab contract');
  const fields = array(content['formFields']).map(record)
    .filter(field => field['type'] === 'FILE_UPLOAD');
  // The existing selector supports exactly one document group. Fail closed for other shapes.
  if (fields.length !== 1) throw new Error('Unsupported document contract');
  const details = record(record(fields[0]['documentUpload'])['documentDetails']);
  if (details['minDocumentsToUpload'] !== 1 || details['maxDocumentsToUpload'] !== 1) {
    throw new Error('Unsupported document selection count');
  }
  const documents = array(details['documentsAccepted']).map(record)
    .filter(doc => flag(doc['isApplicable']))
    .map(doc => ({
      id: string(doc['value']), label: string(doc['label']),
      required: flag(doc['isFileUploadRequired'])
    }));
  if (new Set(documents.map(doc => doc.id)).size !== documents.length) {
    throw new Error('Duplicate document ID');
  }
  return documents;
}
