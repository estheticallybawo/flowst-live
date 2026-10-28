export interface PartnerCredit {
  id: string;
  category: string;
  location?: string;
  name?: string;
  logoSrc?: string;
  website?: string;
}

export const PARTNERS: readonly PartnerCredit[] = [
  {
    id: "startupin60",
    name: "in60",
    category: "Media partner",
    website: "https://startupin60.com/",
    logoSrc: "/assets/partners/startupin60.jpg",
  },
];
