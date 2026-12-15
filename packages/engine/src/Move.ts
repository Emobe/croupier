export interface Move<TType extends string = string, TPayload = unknown> {
  readonly type: TType;
  readonly player: string;
  readonly payload: TPayload;
}
