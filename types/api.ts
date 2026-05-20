export type Restaurant = {
  id: number;
  name: string;
  category: string;
  location: string;
  rating: number;
  image: string;
};

export type MenuCategory = {
  id: number;
  name: string;
  slug: string;
};

export type MenuResponse = {
  restaurant: string;
  tableNumber: string;
  orderStatus: string;
  categories: MenuCategory[];
};

export type DrinkItem = {
  id: number;
  name: string;
  volume?: string;
  ingredients?: string;
  price: number;
  quantity: number;
  image: string;
};

export type CartItem = {
  id: number;
  name: string;
  volume?: string;
  ingredients?: string;
  price: number;
  quantity: number;
  image?: string;
};

export type CartResponse = {
  items: CartItem[];
  total: number;
  currency: string;
};

export type PaymentMethod = {
  id: number;
  name: string;
  logo: string;
};

export type PaymentResult = {
  success: boolean;
  message: string;
  invoiceId: string;
  amount: number;
};

export type FeedbackResult = {
  success: boolean;
  message: string;
};
