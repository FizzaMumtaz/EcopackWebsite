/** Quote form state shared by the client form and the server action (no validation library, so it stays light in the client bundle). */
export const TEXT_FIELDS = [
  'company', 'name', 'email', 'phone', 'country', 'industry', 'productType', 'capacity',
  'preformWeight', 'neck', 'quantity', 'application', 'delivery', 'details', 'product',
] as const;
export type TextField = (typeof TEXT_FIELDS)[number];

export type QuoteState = {
  status: 'idle' | 'error';
  message?: string;
  fieldErrors?: Partial<Record<TextField | 'drawing' | 'consent', string>>;
  values?: Partial<Record<TextField, string>>;
  /** Bumped on every failed attempt so the form remounts with the returned values. */
  attempt: number;
};

export const INITIAL_QUOTE_STATE: QuoteState = { status: 'idle', attempt: 0 };
