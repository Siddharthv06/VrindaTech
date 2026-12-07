export type ProjectNeed =
  | 'website'
  | 'redesign'
  | 'web-app'
  | 'ecommerce'
  | 'advice';

export interface ContactFormValues {
  name: string;
  business: string;
  email: string;
  phone: string;
  message: string;
  needs: ProjectNeed[];
}

export interface ContactApiResponse {
  ok: boolean;
  configured: boolean;
  message: string;
  fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
}
