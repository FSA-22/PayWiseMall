export type AboutServiceIcon =
  | 'store'
  | 'storefront'
  | 'savings'
  | 'plans'
  | 'protection';

export const aboutServices = [
  {
    id: 'marketplace',
    shortLabel: 'Market',
    title: 'An online marketplace',
    description:
      'Customers can discover products offered by participating vendors through PayWise Mall.',
    imageNeed: 'Marketplace or shopping experience photograph',
    icon: 'store',
  },
  {
    id: 'storefronts',
    shortLabel: 'Stores',
    title: 'Dedicated digital storefronts',
    description:
      'Vendors can present their businesses and products online. A physical business location is optional.',
    imageNeed: 'Vendor storefront photograph',
    icon: 'storefront',
  },
  {
    id: 'savings',
    shortLabel: 'Saving',
    title: 'Savings towards selected products',
    description:
      'Customers can save towards products they choose. Savings goals and progress are distinct from a customer-held wallet balance.',
    imageNeed: 'Customer savings or selected product photograph',
    icon: 'savings',
  },
  {
    id: 'plans',
    shortLabel: 'Plans',
    title: 'Vendor subscription plans',
    description:
      'PayWise Mall groups vendor subscriptions into Basic, Premium, and Platinum plans.',
    imageNeed: 'Vendor subscription plans illustration',
    icon: 'plans',
  },
  {
    id: 'protection',
    shortLabel: 'Trust',
    title: 'Vendor accountability and customer protection',
    description:
      'Vendor accountability and customer protection are core principles of the PayWise Mall platform.',
    imageNeed: 'Vendor accountability or customer protection illustration',
    icon: 'protection',
  },
] as const;

export const aboutHeroImageNeeds = [
  'Clothing display photograph',
  'Reusable shopping bag photograph',
  'Shopping bags photograph',
  'Vendor storefront photograph',
];

export const aboutBrandLogoSlots = Array.from(
  { length: 8 },
  (_, index) => `Brand logo ${index + 1}`,
);

export const aboutHighlights = [
  {
    title: 'Online marketplace',
    description: 'A platform connecting customers with participating vendors.',
  },
  {
    title: 'Digital storefronts',
    description: 'Vendors can present products and businesses online.',
  },
  {
    title: 'Three vendor plans',
    description: 'Basic, Premium, and Platinum subscription tiers.',
  },
  {
    title: 'Customer savings',
    description: 'Save towards products customers choose.',
  },
];
