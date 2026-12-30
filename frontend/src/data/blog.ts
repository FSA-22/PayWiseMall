export interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  imageDescription: string;
}

export const featuredBlogPosts: BlogPost[] = [
  {
    id: 'compare-products',
    title: 'A thoughtful way to compare products',
    category: 'Shopping Guides',
    excerpt:
      'Start with the details that matter to you: features, materials, size, and the information each seller provides. Comparing similar options side by side can help you choose with care instead of relying on a headline alone.',
    imageDescription: 'Featured topic: calm ocean at sunset',
  },
  {
    id: 'vendor-storefronts',
    title: 'What to look for in a vendor storefront',
    category: 'Vendors',
    excerpt:
      'A digital storefront gives a vendor space to introduce their business and present product listings. Take time to read the available details so you understand who is offering an item and what is included.',
    imageDescription: 'Featured topic: historic stone architecture',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'focused-browsing',
    title: 'Browse with a clear idea of what you need',
    category: 'Shopping Guides',
    excerpt:
      'Before you compare listings, note the features, size, and price range that matter to you. A short checklist can keep your search focused and make trade-offs between similar products easier to see.',
    imageDescription: 'Quiet lakeside landscape with birds',
  },
  {
    id: 'read-product-details',
    title: 'How to read a product listing',
    category: 'Shopping Guides',
    excerpt:
      'Look beyond a product name. Review the description, specifications, images, and seller information together. If a listing leaves an important question unanswered, pause and seek clarification before deciding.',
    imageDescription: 'Close-up of a prepared meal',
  },
  {
    id: 'online-storefronts',
    title: 'Discover the value of a digital storefront',
    category: 'Vendors',
    excerpt:
      'A dedicated storefront lets a vendor introduce their business and organize product listings in one online place. It also gives shoppers context to consider while they explore available products.',
    imageDescription: 'Bridge across a city at dusk',
  },
  {
    id: 'online-first-businesses',
    title: 'Online-first businesses belong in the marketplace',
    category: 'Vendors',
    excerpt:
      'A seller does not need a physical shop to build an online presence. PayWise Mall supports online-only businesses as well as vendors who already operate from a physical location.',
    imageDescription: 'Local market stalls and produce',
  },
  {
    id: 'savings-goal',
    title: 'Start a savings goal around a product you choose',
    category: 'Savings',
    excerpt:
      'Begin by identifying the product you are saving towards and choosing a pace that fits your circumstances. Keep savings goals distinct from assumptions about money custody, a wallet balance, or an unapproved payment plan.',
    imageDescription: 'Notebook and calculator on a desk',
  },
  {
    id: 'compare-similar-items',
    title: 'Compare similar products without rushing',
    category: 'Shopping Guides',
    excerpt:
      'Put a few options side by side and compare their features, materials, sizes, and seller-provided details. Reviewing the differences together can help you recognize which trade-offs matter most to you.',
    imageDescription: 'Vendor reviewing product options',
  },
  {
    id: 'vendor-accountability',
    title: 'Why vendor accountability matters',
    category: 'Marketplace',
    excerpt:
      'A trusted marketplace needs clear expectations for sellers and thoughtful ways to protect customers. Vendor accountability and customer protection are core requirements for PayWise Mall.',
    imageDescription: 'People discussing customer feedback',
  },
  {
    id: 'product-shortlist',
    title: 'Build a product shortlist that works for you',
    category: 'Shopping Guides',
    excerpt:
      'Keep a small list of the options you are considering and note what makes each one suitable. Returning to the product details before you decide can help keep your choice grounded in your priorities.',
    imageDescription: 'Written feedback on a chalkboard',
  },
];

export const blogCategories = Array.from(
  new Set(blogPosts.map((post) => post.category)),
);
