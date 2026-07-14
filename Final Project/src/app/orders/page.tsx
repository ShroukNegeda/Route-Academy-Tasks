"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ordersAPI } from "@/lib/api";
import { Order } from "@/types";
import { useAuth } from "@/context/AuthContext";
import MainLayout from "@/components/layout/MainLayout";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  Package,
  CheckCircle,
  Clock,
  Truck,
  CreditCard,
  Banknote,
  Loader2,
  ShoppingBag,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import Image from "next/image";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) { router.push("/auth/login"); return; }
    if (user?._id) {
      ordersAPI.getUserOrders(user._id).then((r) => {
        setOrders(r.data);
        setLoading(false);
      }).catch(() => setLoading(false));
    }
  }, [isAuthenticated, user]);

  const getStatusInfo = (order: Order) => {
    if (order.isDelivered) return { label: "Delivered", color: "text-green-600 bg-green-50", icon: CheckCircle };
    if (order.isPaid) return { label: "Processing", color: "text-blue-600 bg-blue-50", icon: Truck };
    return { label: "Pending", color: "text-yellow-600 bg-yellow-50", icon: Clock };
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

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <Package className="w-8 h-8" />
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-24">
            <Package className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-bold mb-3">No orders yet</h2>
            <p className="text-muted-foreground mb-8">Your orders will appear here</p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90"
            >
              <ShoppingBag className="w-5 h-5" />
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const { label, color, icon: Icon } = getStatusInfo(order);
              const isExpanded = expandedOrder === order._id;

              return (
                <div
                  key={order._id}
                  className="bg-card border border-border rounded-xl overflow-hidden"
                >
                  {/* Order header */}
                  <button
                    onClick={() => setExpandedOrder(isExpanded ? null : order._id)}
                    className="w-full text-left p-5 hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className={cn("flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium", color)}>
                          <Icon className="w-3.5 h-3.5" />
                          {label}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          #{order._id.slice(-8).toUpperCase()}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          {order.paymentMethodType === "card" ? (
                            <CreditCard className="w-4 h-4" />
                          ) : (
                            <Banknote className="w-4 h-4" />
                          )}
                          {order.paymentMethodType === "card" ? "Online" : "Cash"}
                        </div>
                        <span className="font-bold">{formatPrice(order.totalOrderPrice)}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>Ordered: {new Date(order.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}</span>
                      <span>•</span>
                      <span>{order.cartItems.length} item{order.cartItems.length !== 1 ? "s" : ""}</span>
                    </div>
                  </button>

                  {/* Expanded details */}
                  {isExpanded && (
                    <div className="border-t border-border p-5 space-y-5">
                      {/* Items */}
                      <div className="space-y-3">
                        {order.cartItems.map((item) => (
                          <div key={item._id} className="flex items-center gap-3">
                            <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                              <img
                                src={item.product.imageCover}
                                alt={item.product.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <Link href={`/products/${item.product._id}`} className="text-sm font-medium hover:text-primary transition-colors line-clamp-1">
                                {item.product.title}
                              </Link>
                              <p className="text-xs text-muted-foreground">Qty: {item.count}</p>
                            </div>
                            <span className="text-sm font-medium">{formatPrice(item.price * item.count)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Shipping address */}
                      <div className="bg-muted/50 rounded-lg p-4 text-sm">
                        <p className="font-medium mb-1">Shipping Address</p>
                        <p className="text-muted-foreground">{order.shippingAddress.details}</p>
                        <p className="text-muted-foreground">{order.shippingAddress.city} • {order.shippingAddress.phone}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
