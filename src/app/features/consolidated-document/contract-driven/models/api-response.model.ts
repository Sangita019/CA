export type JsonValue = null | boolean | number | string | readonly JsonValue[] | { readonly [key: string]: JsonValue };

export interface ApiResponse<T> {
  readonly success: boolean;
  readonly body: T;
}
