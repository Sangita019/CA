export interface CustomerTabDto {
  readonly id: string;
  readonly header: string;
  readonly description: string;
  readonly subHeader: string;
  readonly order: number;
  readonly enabled: boolean;
  readonly isEnabled: boolean;
  readonly mandatory: boolean;
  readonly isMandatory: boolean;
  readonly valid: boolean;
  readonly isValid: boolean;
}

export interface CustomerTabsResponse {
  readonly body: { readonly tabs: readonly CustomerTabDto[] };
}
