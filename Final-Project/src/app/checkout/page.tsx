"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ordersAPI } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import MainLayout from "@/components/layout/MainLayout";
import { formatPrice } from "@/lib/utils";
import {
  MapPin,
  Phone,
  Building,
  CreditCard,
  Banknote,
  Loader2,
  CheckCircle,
  Package,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const schema = z.object({
  details: z.string().min(10, "Please enter full address details"),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, "Invalid phone number"),
  city: z.string().min(2, "City is required"),
});

type FormData = z.infer<typeof schema>;

function CheckoutContent() {
  const searchParams = useSearchParams();
  const cartId = searchParams.get("cartId");
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { cart, fetchCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (!isAuthenticated) { router.push("/auth/login"); return; }
    if (!cartId) { router.push("/cart"); }
  }, [isAuthenticated, cartId]);

  const onSubmit = async (data: FormData) => {
    if (!cartId) return;
    try {
      if (paymentMethod === "card") {
        const res = await ordersAPI.createOnlineOrder(cartId, data);
        window.location.href = res.data.session.url;
      } else {
        await ordersAPI.createCashOrder(cartId, data);
        await fetchCart();
        setSuccess(true);
        toast.success("Order placed successfully!");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to place order");
    }
  };

  if (success) {
    return (
      <MainLayout>
        <div className="max-w-lg mx-auto px-4 py-24 text-center">
          <div className="flex justify-center mb-6">
            <CheckCircle className="w-24 h-24 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold mb-3">Order Placed!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for your order. We'll deliver it as soon as possible!
          </p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => router.push("/orders")}
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:opacity-90"
            >
              <Package className="w-5 h-5" />
              View My Orders
            </button>
            <button
              onClick={() => router.push("/")}
              className="py-3 rounded-xl border border-border hover:bg-accent transition-colors font-medium"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form */}
          <div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Shipping address */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="font-bold text-lg mb-5 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Shipping Address
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Address Details</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <textarea
                        {...register("details")}
                        rows={3}
                        placeholder="Building, street, area..."
                        className="w-full pl-9 pr-4 py-2 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      />
                    </div>
                    {errors.details && <p className="text-destructive text-xs mt-1">{errors.details.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        {...register("phone")}
                        type="tel"
                        placeholder="01xxxxxxxxx"
                        className="w-full pl-9 pr-4 py-3 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">City</label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        {...register("city")}
                        type="text"
                        placeholder="Cairo, Alexandria..."
                        className="w-full pl-9 pr-4 py-3 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    {errors.city && <p className="text-destructive text-xs mt-1">{errors.city.message}</p>}
                  </div>
                </div>
              </div>

              {/* Payment method */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="font-bold text-lg mb-5">Payment Method</h2>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cash")}
                    className={cn(
                      "flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all",
                      paymentMethod === "cash"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <Banknote className={cn("w-8 h-8", paymentMethod === "cash" ? "text-primary" : "text-muted-foreground")} />
                    <span className="text-sm font-medium">Cash on Delivery</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={cn(
                      "flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all",
                      paymentMethod === "card"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <CreditCard className={cn("w-8 h-8", paymentMethod === "card" ? "text-primary" : "text-muted-foreground")} />
                    <span className="text-sm font-medium">Online Payment</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {isSubmitting && <Loader2 className="w-5 h-5 animate-spin" />}
                {paymentMethod === "card" ? "Pay Online" : "Place Order"}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
              <h2 className="font-bold text-lg mb-5">Order Summary</h2>

              {cart && (
                <>
                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                    {cart.products.map((item) => (
                      <div key={item._id} className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                          <img
                            src={item.product.imageCover}
                            alt={item.product.title}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                            {item.count}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium line-clamp-1">{item.product.title}</p>
                          <p className="text-xs text-muted-foreground">{formatPrice(item.price)}</p>
                        </div>
                        <span className="text-sm font-medium">{formatPrice(item.price * item.count)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{formatPrice(cart.totalCartPrice)}</span>
                    </div>
                    {cart.totalPriceAfterDiscount && (
                      <div className="flex justify-between text-green-600">
                        <span>After coupon</span>
                        <span>{formatPrice(cart.totalPriceAfterDiscount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-green-600">Free</span>
                    </div>
                    <div className="flex justify-between font-bold text-base border-t border-border pt-2 mt-2">
                      <span>Total</span>
                      <span>{formatPrice(cart.totalPriceAfterDiscount ?? cart.totalCartPrice)}</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <MainLayout>
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </MainLayout>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
