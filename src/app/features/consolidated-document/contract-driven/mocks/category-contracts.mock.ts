import type { CategoryContractResponse } from '../models/category-contract.model';
import { ComponentType } from '../constants/component-type.constant';

export const DEMO_CATEGORIES = [
  { id: 'ENTITY_POI', label: 'Entity (POI)', documentId: 'MOA', documentLabel: 'Memorandum of Association' },
  { id: 'PAN', label: 'PAN', documentId: 'PAN_CARD', documentLabel: 'PAN Card' }
] as const;

export function getMockCategoryContract(tabId: string): CategoryContractResponse {
  const category = DEMO_CATEGORIES.find(item => item.id === tabId);
  if (!category) throw new Error('Unknown mock category');
  return {
    success: true,
    body: { content: {
      tabName: category.id, isFirstTimeLoad: true,
      formFields: [{
        id: 'selectedDocument', order: 1, label: 'Select 1 document',
        type: ComponentType.FILE_UPLOAD, isMandatory: true,
        isDisabled: false, isReadOnly: false, isPrefilled: false,
        isDataFlowLinked: false, isFileUploadOptional: false,
        requestPayload: { requestType: 'FORM_DATA', requestField: 'selectedDocument' },
        documentUpload: { documentDetails: {
          minDocumentsToUpload: 1, maxDocumentsToUpload: 1,
          documentsAccepted: [{
            order: 1, label: category.documentLabel, value: category.documentId,
            isApplicable: true, isReusable: false, isRecommendable: false,
            isFileUploadRequired: true, isFileUploadOptional: false
          }]
        } }
      }]
    } }
  };
}
