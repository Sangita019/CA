import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { DynamicRendererComponent } from './dynamic-renderer.component';
import { getMockCategoryContract } from '../../mocks/category-contracts.mock';
import { mapLiveDocuments } from '../../../adapters/consolidated-tab.adapter';

describe('DynamicRendererComponent', () => {
  it('rejects unsupported field types', () => {
    const fixture = TestBed.createComponent(DynamicRendererComponent);
    const response = getMockCategoryContract('ENTITY_POI');
    const control = new FormControl<string | null>(null);
    fixture.componentRef.setInput('field', { ...response.body.content.formFields[0], type: 'UNKNOWN' });
    fixture.componentRef.setInput('documents', mapLiveDocuments(response, 'ENTITY_POI'));
    fixture.componentRef.setInput('control', control);
    fixture.detectChanges();
    expect(control.hasError('unsupportedContract')).toBe(true);
  });
});
