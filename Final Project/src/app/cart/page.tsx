"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import MainLayout from "@/components/layout/MainLayout";
import { formatPrice } from "@/lib/utils";
import {
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  ShoppingBag,
  Tag,
  Loader2,
} from "lucide-react";
import { cartAPI } from "@/lib/api";
import { toast } from "sonner";

export default function CartPage() {
  const { cart, loading, updateQuantity, removeFromCart, fetchCart } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [coupon, setCoupon] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) { router.push("/auth/login"); return; }
    fetchCart();
  }, [isAuthenticated]);

  const applyCoupon = async () => {
    if (!coupon.trim()) return;
    try {
      setCouponLoading(true);
      await cartAPI.applyCoupon(coupon);
      await fetchCart();
      toast.success("Coupon applied!");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Invalid coupon");
    } finally {
      setCouponLoading(false);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </MainLayout>
    );
  }

  if (!cart || cart.products.length === 0) {
    return (
      <MainLayout>
        <div className="max-w-lg mx-auto px-4 py-24 text-center">
          <ShoppingCart className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-3">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8">Add some products to get started!</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            <ShoppingBag className="w-5 h-5" />
            Start Shopping
          </Link>
        </div>
      </MainLayout>
    );
  }

  const total = cart.totalPriceAfterDiscount ?? cart.totalCartPrice;

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <ShoppingCart className="w-8 h-8" />
          My Cart
          <span className="text-lg text-muted-foreground font-normal">
            ({cart.products.length} items)
          </span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.products.map((item) => (
              <div
                key={item._id}
                className="bg-card border border-border rounded-xl p-4 flex gap-4"
              >
                {/* Image */}
                <Link href={`/products/${item.product._id}`} className="flex-shrink-0">
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={item.product.imageCover}
                      alt={item.product.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item.product._id}`}>
                    <h3 className="font-medium hover:text-primary transition-colors line-clamp-2">
                      {item.product.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {item.product.category?.name}
                  </p>
                  <p className="font-bold text-lg mt-1">{formatPrice(item.price)}</p>
                </div>

                {/* Qty + Remove */}
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeFromCart(item.product._id)}
                    className="text-muted-foreground hover:text-destructive transition-colors p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex items-center border border-border rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.product._id, item.count - 1)}
                      disabled={item.count <= 1}
                      className="px-2 py-1.5 hover:bg-accent transition-colors disabled:opacity-40"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 py-1.5 text-sm font-medium min-w-[2rem] text-center">
                      {item.count}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product._id, item.count + 1)}
                      className="px-2 py-1.5 hover:bg-accent transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-bold text-lg mb-5">Order Summary</h2>

              <div className="space-y-3 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal ({cart.products.length} items)</span>
                  <span>{formatPrice(cart.totalCartPrice)}</span>
                </div>
                {cart.totalPriceAfterDiscount && cart.totalPriceAfterDiscount < cart.totalCartPrice && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-{formatPrice(cart.totalCartPrice - cart.totalPriceAfterDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="flex gap-2 mb-4">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Coupon code"
                    className="w-full pl-9 pr-3 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-background"
                  />
                </div>
                <button
                  onClick={applyCoupon}
                  disabled={couponLoading}
                  className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50"
                >
                  {couponLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Apply"}
                </button>
              </div>

              <Link
                href={`/checkout?cartId=${cart._id}`}
                className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <Link
              href="/products"
              className="flex items-center justify-center gap-2 w-full border border-border py-3 rounded-xl font-medium hover:bg-accent transition-colors text-sm"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
