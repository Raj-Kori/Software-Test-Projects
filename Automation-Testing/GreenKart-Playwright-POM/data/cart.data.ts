export interface GreenKartJourneyCase {
  id: string;
  productName: string;
  quantity: number;
  country: string;
  promoCode?: string;
}

export const GREENKART_CASES: Record<string, GreenKartJourneyCase> = {
  fullJourney: {
    id: 'GK-E2E-001',
    productName: 'Tomato',
    quantity: 2,
    country: 'India',
  },
  promoJourney: {
    id: 'GK-E2E-002',
    productName: 'Brocolli',
    quantity: 1,
    country: 'India',
    promoCode: 'rahulshettyacademy',
  },
};
