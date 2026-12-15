import { ComponentType } from 'src/app/nri/workflow/constants/component-type.constant';
import { ContractCompTypeMap } from 'src/app/nri/workflow/constants/contract-comp-mapper.constant';
import { ApplicableDocumentSelectorComponent } from '../components/applicable-document-selector/applicable-document-selector.component';

export const ConsolidatedContractCompTypeMap = {
  ...ContractCompTypeMap,
  [ComponentType.FILE_UPLOAD]: ApplicableDocumentSelectorComponent
} as const;
