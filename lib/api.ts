import Constants from 'expo-constants';
import type {
  CartResponse,
  DrinkItem,
  FeedbackResult,
  MenuResponse,
  PaymentMethod,
  PaymentResult,
  Restaurant,
} from '@/types/api';

export const getApiUrl = () => {
  const hostUri = Constants.expoConfig?.hostUri;
  const ip = hostUri ? hostUri.split(':')[0] : '10.0.2.2';
  return `http://${ip}:3000/api`;
};

async function fetchJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${getApiUrl()}${path}`);
    if (response.ok) {
      return (await response.json()) as T;
    }
  } catch {
    console.log(`API ${path} unavailable, using fallback data`);
  }
  return fallback;
}

export async function fetchRestaurants(): Promise<Restaurant[]> {
  return fetchJson('/restaurants', FALLBACK_RESTAURANTS);
}

export async function fetchMenu(): Promise<MenuResponse> {
  return fetchJson('/menu', FALLBACK_MENU);
}

export async function fetchDrinks(): Promise<DrinkItem[]> {
  return fetchJson('/menu/drinks', FALLBACK_DRINKS);
}

export async function fetchCart(): Promise<CartResponse> {
  return fetchJson('/cart', FALLBACK_CART);
}

export async function fetchPaymentMethods(): Promise<PaymentMethod[]> {
  return fetchJson('/payments/methods', FALLBACK_PAYMENT_METHODS);
}

export async function payOrder(): Promise<PaymentResult> {
  try {
    const response = await fetch(`${getApiUrl()}/payments/pay`, { method: 'POST' });
    if (response.ok) {
      return (await response.json()) as PaymentResult;
    }
  } catch {
    console.log('Payment API unavailable, using fallback');
  }
  return FALLBACK_PAYMENT_RESULT;
}

export async function submitFeedback(rating: number): Promise<FeedbackResult> {
  try {
    const response = await fetch(`${getApiUrl()}/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating }),
    });
    if (response.ok) {
      return (await response.json()) as FeedbackResult;
    }
  } catch {
    console.log('Feedback API unavailable, using fallback');
  }
  return { success: true, message: 'Thank you for your feedback' };
}

const FALLBACK_RESTAURANTS: Restaurant[] = [
  {
    id: 1,
    name: 'Choose Kigali',
    category: 'World, African, Pizzeria, Coffee',
    location: 'Kigali Heights',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4',
  },
  {
    id: 2,
    name: 'Heaven Restaurant',
    category: 'Fine Dining',
    location: 'Kiyovu',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9',
  },
  {
    id: 3,
    name: 'Pili Pili',
    category: 'Grill & Lounge',
    location: 'Kimihurura',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b',
  },
];

const FALLBACK_MENU: MenuResponse = {
  restaurant: 'Choose Kigali',
  tableNumber: 'N8',
  orderStatus: 'Ordered',
  categories: [
    { id: 1, name: 'Appetizer', slug: 'appetizer' },
    { id: 2, name: 'Starter', slug: 'starter' },
    { id: 3, name: 'Main', slug: 'main' },
    { id: 4, name: 'Dessert', slug: 'dessert' },
    { id: 5, name: 'Drink', slug: 'drink' },
  ],
};

const FALLBACK_DRINKS: DrinkItem[] = [
  {
    id: 1,
    name: 'Tom Yummy',
    volume: '12.5',
    ingredients: 'Kaffir Lime Vodka, Lemongrass, Ginger, Citrus',
    price: 5000,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d8b',
  },
  {
    id: 2,
    name: 'Singapore Sling',
    volume: '12.5',
    ingredients: 'Gin, Grenadine, Citrus, Cucumber',
    price: 5000,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1551024709-8f244befb73e',
  },
  {
    id: 3,
    name: 'White Russian',
    volume: '12.5',
    ingredients: 'Vanilla, Coffee and Chocolate with hints of Orange',
    price: 6000,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1575023782549-62e69d46b0b4',
  },
];

const FALLBACK_CART: CartResponse = {
  currency: 'Frw',
  total: 16000,
  items: FALLBACK_DRINKS.map((d) => ({
    id: d.id,
    name: d.name,
    volume: d.volume,
    ingredients: d.ingredients,
    price: d.price,
    quantity: d.quantity,
    image: d.image,
  })),
};

const FALLBACK_PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 1,
    name: 'MTN Mobile Money',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/New-mtn-logo.jpg',
  },
  {
    id: 2,
    name: 'Airtel Money',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Airtel_logo.svg',
  },
  {
    id: 3,
    name: 'Cash',
    logo: 'https://cdn-icons-png.flaticon.com/512/2489/2489756.png',
  },
];

const FALLBACK_PAYMENT_RESULT: PaymentResult = {
  success: true,
  message: 'Payment successful',
  invoiceId: 'INV-2026-001',
  amount: 16000,
};
