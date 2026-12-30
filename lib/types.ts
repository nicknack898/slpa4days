export type ProductType =
  | 'apparel'
  | 'stickers'
  | 'badge-reels'
  | 'drinkware'
  | 'totes'
  | 'digital-tools';

export type RoleTag = 'student' | 'school-based' | 'clinic-medical' | 'proud-family';

export type ProductBadge = 'New' | 'Best Seller' | 'Made to Order' | 'Coming Soon';

export type ProductVariant = {
  id: string;
  name: string;
  value: string;
  hex?: string;
  available: boolean;
  printifyVariantId?: string;
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProductType;
  collectionTags: string[];
  roleTags: RoleTag[];
  designFamily: string;
  images: string[];
  variants: {
    colors?: ProductVariant[];
    sizes?: ProductVariant[];
  };
  price: number;
  compareAtPrice?: number;
  badge?: ProductBadge;
  available: boolean;
  madeToOrder: boolean;
  estimatedFulfillmentText: string;
  stripePriceId?: string;
  printifyProductId?: string;
  printifyVariantMap?: Record<string, string>;
  details: string[];
};

export type CartItem = {
  productId: string;
  slug: string;
  title: string;
  price: number;
  image: string;
  color?: string;
  size?: string;
  quantity: number;
};
