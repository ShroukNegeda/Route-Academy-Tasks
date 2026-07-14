"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { wishlistAPI } from "@/lib/api";
import { Product } from "@/types";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import MainLayout from "@/components/layout/MainLayout";
import { formatPrice } from "@/lib/utils";
import { Heart, ShoppingCart, Trash2, Loader2, ShoppingBag } from "lucide-react";
import { ProductGridSkeleton } from "@/components/shared/Skeleton";

export default function WishlistPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) { router.push("/auth/login"); return; }
    wishlistAPI.get().then((r) => {
      setProducts(r.data.data);
      setLoading(false);
    });
  }, [isAuthenticated]);

  const handleRemove = (productId: string) => {
    removeFromWishlist(productId);
    setProducts((prev) => prev.filter((p) => p._id !== productId));
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="max-w-7xl mx-auto px-4 py-10">
          <ProductGridSkeleton count={8} />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <Heart className="w-8 h-8 text-destructive" />
          My Wishlist
          <span className="text-lg text-muted-foreground font-normal">
            ({products.length} items)
          </span>
        </h1>

        {products.length === 0 ? (
          <div className="text-center py-24">
            <Heart className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-bold mb-3">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-8">Save your favorite products here</p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90"
            >
              <ShoppingBag className="w-5 h-5" />
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-card border border-border rounded-xl overflow-hidden group"
              >
                <Link href={`/products/${product._id}`} className="relative block aspect-square overflow-hidden bg-muted">
                  <Image
                    src={product.imageCover}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                <div className="p-4">
                  <p className="text-xs text-primary font-medium mb-1">{product.category?.name}</p>
                  <Link href={`/products/${product._id}`}>
                    <h3 className="font-medium text-sm line-clamp-2 hover:text-primary transition-colors mb-2">
                      {product.title}
                    </h3>
                  </Link>
                  <p className="font-bold text-base mb-4">
                    {formatPrice(product.priceAfterDiscount ?? product.price)}
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => addToCart(product._id)}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button>
                    <button
                      onClick={() => handleRemove(product._id)}
                      className="p-2 border border-border rounded-lg text-muted-foreground hover:text-destructive hover:border-destructive transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
