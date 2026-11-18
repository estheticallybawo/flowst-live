export interface PartnerCredit {
  id: string;
  category: string;
  location?: string;
  name?: string;
  logoSrc?: string;
  website?: string;
}

export const PARTNERS: readonly PartnerCredit[] = [];
