export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  photo?: string;
  role: string;
}

export interface Product {
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount?: number;
  imageCover: string;
  images: string[];
  category: Category;
  brand: Brand;
  ratingsAverage: number;
  ratingsQuantity: number;
  sold: number;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface CartItem {
  _id: string;
  product: Product;
  count: number;
  price: number;
}

export interface Cart {
  _id: string;
  cartOwner: string;
  products: CartItem[];
  totalCartPrice: number;
  totalPriceAfterDiscount?: number;
}

export interface WishlistItem extends Product {}

export interface Address {
  _id: string;
  alias: string;
  details: string;
  phone: string;
  city: string;
  postalCode: string;
}

export interface OrderItem {
  product: Product;
  count: number;
  price: number;
  _id: string;
}

export interface Order {
  _id: string;
  user: string;
  cartItems: OrderItem[];
  shippingAddress: {
    details: string;
    phone: string;
    city: string;
  };
  paymentMethodType: "cash" | "card";
  totalOrderPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  paidAt?: string;
  deliveredAt?: string;
  createdAt: string;
}
