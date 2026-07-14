"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import { Cart } from "@/types";
import { cartAPI } from "@/lib/api";
import { useAuth } from "./AuthContext";
import { toast } from "sonner";

interface CartContextType {
  cart: Cart | null;
  cartCount: number;
  loading: boolean;
  fetchCart: () => Promise<void>;
  addToCart: (productId: string) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, count: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType>({
  cart: null,
  cartCount: 0,
  loading: false,
  fetchCart: async () => {},
  addToCart: async () => {},
  removeFromCart: async () => {},
  updateQuantity: async () => {},
  clearCart: async () => {},
});

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      setLoading(true);
      const { data } = await cartAPI.get();
      setCart(data.data);
    } catch {
      setCart(null);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId: string) => {
    try {
      await cartAPI.add(productId);
      toast.success("Added to cart!");
      await fetchCart();
    } catch {
      toast.error("Failed to add to cart");
    }
  };

  const removeFromCart = async (productId: string) => {
    try {
      await cartAPI.remove(productId);
      toast.success("Removed from cart");
      await fetchCart();
    } catch {
      toast.error("Failed to remove from cart");
    }
  };

  const updateQuantity = async (productId: string, count: number) => {
    try {
      await cartAPI.updateQuantity(productId, count);
      await fetchCart();
    } catch {
      toast.error("Failed to update quantity");
    }
  };

  const clearCart = async () => {
    try {
      await cartAPI.clear();
      setCart(null);
      toast.success("Cart cleared");
    } catch {
      toast.error("Failed to clear cart");
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount: cart?.products?.length ?? 0,
        loading,
        fetchCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
