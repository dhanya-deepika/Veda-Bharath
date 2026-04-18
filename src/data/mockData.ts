export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  stock: number;
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ayurvedic Herbal Tea',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1544787210-22dbdc67e9c9?w=500&auto=format&fit=crop&q=60',
    category: 'Wellness',
    description: 'A soothing blend of traditional Indian herbs for daily wellness.',
    rating: 4.8,
    stock: 50,
  },
  {
    id: '2',
    name: 'Saffron Threads (1g)',
    price: 25.50,
    image: 'https://images.unsplash.com/photo-1596751303335-ca42b3ca50c1?w=500&auto=format&fit=crop&q=60',
    category: 'Spices',
    description: 'Pure Grade A Kashmiri saffron for exotic flavor and aroma.',
    rating: 4.9,
    stock: 5,
  },
  {
    id: '3',
    name: 'Organic Turmeric Powder',
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d0c9cb5?w=500&auto=format&fit=crop&q=60',
    category: 'Spices',
    description: 'High curcumin content organic turmeric powder.',
    rating: 4.7,
    stock: 100,
  },
  {
    id: '4',
    name: 'Handwoven Cotton Stole',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1520903074185-8ec362b39c57?w=500&auto=format&fit=crop&q=60',
    category: 'Fashion',
    description: 'Beautiful hand-loomed cotton stole from local artisans.',
    rating: 4.6,
    stock: 15,
  },
  {
    id: '5',
    name: 'Hand-Hammered Copper Jug',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&auto=format&fit=crop&q=60',
    category: 'Home Decor',
    description: 'Traditional copper jug for healthy drinking water.',
    rating: 4.5,
    stock: 20,
  },
];

export const CATEGORIES = ['All', 'Wellness', 'Spices', 'Fashion', 'Home Decor'];
