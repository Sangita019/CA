import { ComponentType } from './component-type.constant';
import { DocumentSelectorRendererComponent } from '../components/document-selector-renderer/document-selector-renderer.component';

export const CONTRACT_COMPONENT_MAPPER = {
  [ComponentType.FILE_UPLOAD]: DocumentSelectorRendererComponent
} as const;

export function resolveContractComponent(type: string) {
  return type === ComponentType.FILE_UPLOAD
    ? CONTRACT_COMPONENT_MAPPER[type]
    : undefined;
}
