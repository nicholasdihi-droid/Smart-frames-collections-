import { LucideIcon } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  description: string;
  features: string[];
  dimensions?: string;
  materials?: string;
  careInstructions?: string;
  category: string;
  images: string[];
  options?: {
    name: string;
    values: string[];
  }[];
  isBestSeller?: boolean;
}

export const CATEGORIES = [
  'T-Shirts',
  'Face Caps',
  'Wedding Cards',
  'Birthday Cards',
  'Photo Frames',
  'Fancy Mirrors',
  'Signage & Stamps',
  'Art Drawings'
];

export const PRODUCTS: Product[] = [
  // APPAREL: T-Shirts
  {
    id: 'ts-001',
    name: 'Premium Cotton Classic T-Shirt',
    sku: 'SFC-APP-TS-001',
    price: 24.99,
    originalPrice: 29.99,
    rating: 4.8,
    reviewCount: 342,
    description: 'Experience ultimate comfort with our Premium Cotton Classic T-Shirt. Perfect as a blank canvas for your custom designs or styled minimally on its own.',
    features: [
      '100% combed ring-spun cotton',
      'Pre-shrunk fabric to minimize shrinkage',
      'Side-seamed construction for the perfect fit',
      'Shoulder-to-shoulder taping'
    ],
    materials: '100% Cotton',
    careInstructions: 'Machine wash cold, inside out. Tumble dry low.',
    category: 'T-Shirts',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    ],
    options: [
      { name: 'Size', values: ['S', 'M', 'L', 'XL', 'XXL'] },
      { name: 'Color', values: ['White', 'Black', 'Navy', 'Heather Grey'] }
    ],
    isBestSeller: true,
  },
  {
    id: 'ts-002',
    name: 'Heavyweight Streetwear Tee',
    sku: 'SFC-APP-TS-002',
    price: 29.99,
    rating: 4.9,
    reviewCount: 128,
    description: 'A heavyweight, boxy fit tee perfect for streetwear brands and custom prints. Thick, durable, and incredibly stylish.',
    features: ['Boxy oversize fit', 'Heavyweight cotton (220gsm)'],
    category: 'T-Shirts',
    images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    options: [{ name: 'Size', values: ['S', 'M', 'L'] }, { name: 'Color', values: ['Sand', 'Olive', 'Black'] }]
  },

  // APPAREL: Face Caps
  {
    id: 'fc-001',
    name: 'Classic Dad Hat',
    sku: 'SFC-APP-FC-001',
    price: 18.00,
    rating: 4.6,
    reviewCount: 89,
    description: 'The classic unconstructed dad hat. A perfect, subtle canvas for custom embroidery or subtle styling.',
    features: ['Adjustable strap', '100% washed cotton twill', 'Low profile'],
    category: 'Face Caps',
    images: ['https://images.unsplash.com/photo-1588850561407-ed78c282e89b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    options: [{ name: 'Color', values: ['Khaki', 'Black', 'Navy'] }],
    isBestSeller: true,
  },

  // STATIONERY: Wedding Cards
  {
    id: 'wc-001',
    name: 'Elegant Gold Foil Wedding Invitation',
    sku: 'SFC-STA-WC-001',
    price: 4.50,
    rating: 4.9,
    reviewCount: 204,
    description: 'Make your big day truly special with these elegant gold foil invitations. Fully customizable text and design.',
    features: ['Real gold foil pressing', 'Premium 300gsm cardstock', 'Includes matching envelopes'],
    category: 'Wedding Cards',
    images: ['https://images.unsplash.com/photo-1507504031003-b417219a0fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    isBestSeller: true,
  },
  
  // GIFTS & DECOR: Photo Frames
  {
    id: 'pf-001',
    name: 'Minimalist Oak Wood Photo Frame',
    sku: 'SFC-DEC-PF-001',
    price: 34.00,
    originalPrice: 40.00,
    rating: 4.7,
    reviewCount: 156,
    description: 'Frame your precious memories in our solid oak wood frame. Designed to complement any modern interior.',
    features: ['Solid oak wood', 'Real glass front', 'Can be hung vertically or horizontally'],
    dimensions: '11 x 14 inches (matted to 8x10)',
    category: 'Photo Frames',
    images: ['https://images.unsplash.com/photo-1544967082-d9d25d867d66?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    isBestSeller: true,
  },
  {
    id: 'fm-001',
    name: 'Vintage Ornate Wall Mirror',
    sku: 'SFC-DEC-FM-001',
    price: 129.99,
    rating: 5.0,
    reviewCount: 42,
    description: 'Add a touch of vintage elegance to any room with this intricately detailed ornate wall mirror.',
    features: ['Intricate baroque detailing', 'Premium clear reflection glass'],
    category: 'Fancy Mirrors',
    images: ['https://images.unsplash.com/photo-1618220048045-10a6dbdf83e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80']
  },

  // BUSINESS SERVICES: Signage & Stamps
  {
    id: 'bs-001',
    name: 'Custom Acrylic Business Sign',
    sku: 'SFC-BUS-SS-001',
    price: 85.00,
    rating: 4.8,
    reviewCount: 112,
    description: 'Impress your clients with a sleek, modern custom acrylic sign featuring your brand logo.',
    features: ['3D laser cut lettering', 'Clear or frosted background options', 'Includes standoffs for wall mounting'],
    category: 'Signage & Stamps',
    images: ['https://images.unsplash.com/photo-1558236714-d0a644e5d61d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80']
  },
  {
    id: 'bs-002',
    name: 'Self-Inking Custom Logo Stamp',
    sku: 'SFC-BUS-SS-002',
    price: 25.00,
    rating: 4.7,
    reviewCount: 88,
    description: 'Perfect for packaging or branding. A durable self-inking stamp customized with your logo.',
    features: ['Self-inking mechanism', 'Up to 10,000 impressions before re-inking', 'Custom logo plate'],
    category: 'Signage & Stamps',
    images: ['https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80']
  }
];
