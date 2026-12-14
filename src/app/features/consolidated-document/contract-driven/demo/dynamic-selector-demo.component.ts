import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { DynamicRendererComponent } from '../components/dynamic-renderer/dynamic-renderer.component';
import { DEMO_CATEGORIES, getMockCategoryContract } from '../mocks/category-contracts.mock';
import { mapLiveDocuments } from '../../adapters/consolidated-tab.adapter';

@Component({
  selector: 'ca-dynamic-selector-demo',
  standalone: true,
  imports: [MatButtonModule, DynamicRendererComponent],
  templateUrl: './dynamic-selector-demo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DynamicSelectorDemoComponent {
  readonly categories = DEMO_CATEGORIES;
  readonly activeTab = signal<string>(DEMO_CATEGORIES[0].id);
  private readonly controls = new Map(DEMO_CATEGORIES.map(category =>
    [category.id as string, new FormControl<string | null>(null, Validators.required)] as const));
  readonly contract = computed(() => getMockCategoryContract(this.activeTab()));
  readonly documents = computed(() => mapLiveDocuments(this.contract(), this.activeTab()));
  readonly control = computed(() => {
    const control = this.controls.get(this.activeTab());
    if (!control) throw new Error('Unknown category');
    return control;
  });
}
