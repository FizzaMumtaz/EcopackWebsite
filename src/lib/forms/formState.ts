/** Form state shared by client forms and server actions (no validation library — keeps the client bundle light). */
export type FormState = {
  status: 'idle' | 'error' | 'success';
  message?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string>;
  /** Bumped after every submission so the form remounts (with returned values on error, empty on success). */
  attempt: number;
};

export const INITIAL_FORM_STATE: FormState = { status: 'idle', attempt: 0 };
