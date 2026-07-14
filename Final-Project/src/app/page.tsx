"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { productsAPI, categoriesAPI, brandsAPI } from "@/lib/api";
import { Product, Category, Brand } from "@/types";
import ProductCard from "@/components/features/products/ProductCard";
import { ProductGridSkeleton, Skeleton } from "@/components/shared/Skeleton";
import MainLayout from "@/components/layout/MainLayout";
import {
  ShoppingBag,
  Truck,
  Shield,
  HeadphonesIcon,
  ArrowRight,
  Zap,
} from "lucide-react";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      productsAPI.getAll({ limit: 8, sort: "-ratingsAverage" }),
      categoriesAPI.getAll(),
      brandsAPI.getAll(),
    ]).then(([productsRes, categoriesRes, brandsRes]) => {
      setProducts(productsRes.data.data);
      setCategories(categoriesRes.data.data.slice(0, 6));
      setBrands(brandsRes.data.data.slice(0, 8));
    }).finally(() => setLoading(false));
  }, []);

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <Zap className="w-4 h-4" />
                New Arrivals Every Week
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Shop the{" "}
                <span className="text-primary">Best Products</span>{" "}
                Online
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-md">
                Discover thousands of products across electronics, fashion, beauty, and more. 
                Fast delivery, easy returns, and secure payments.
              </p>
              <div className="flex items-center gap-4">
                <Link
                  href="/products"
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Shop Now
                </Link>
                <Link
                  href="/categories"
                  className="flex items-center gap-2 text-foreground font-semibold hover:text-primary transition-colors"
                >
                  Browse Categories
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/10 rounded-3xl -rotate-3" />
                <div className="relative grid grid-cols-2 gap-4">
                  {loading
                    ? Array.from({ length: 4 }).map((_, i) => (
                        <div
                          key={i}
                          className={`aspect-square rounded-2xl bg-muted animate-pulse ${i % 2 === 1 ? "mt-6" : ""}`}
                        />
                      ))
                    : products.slice(0, 4).map((product, i) => (
                        <div key={product._id} className={`aspect-square rounded-2xl overflow-hidden ${i % 2 === 1 ? "mt-6" : ""}`}>
                          <Image
                            src={product.imageCover}
                            alt={product.title}
                            width={200}
                            height={200}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Truck,
                title: "Free Shipping",
                desc: "On orders over EGP 500",
                color: "text-blue-500 bg-blue-50 dark:bg-blue-950",
              },
              {
                icon: Shield,
                title: "Secure Payment",
                desc: "100% secure transactions",
                color: "text-green-500 bg-green-50 dark:bg-green-950",
              },
              {
                icon: HeadphonesIcon,
                title: "24/7 Support",
                desc: "Always here to help you",
                color: "text-purple-500 bg-purple-50 dark:bg-purple-950",
              },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div
                key={title}
                className="flex items-center gap-4 p-5 bg-card border border-border rounded-xl"
              >
                <div className={`p-3 rounded-xl ${color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Shop by Category</h2>
              <p className="text-muted-foreground mt-1">Find what you're looking for</p>
            </div>
            <Link
              href="/categories"
              className="flex items-center gap-1 text-primary font-medium hover:gap-2 transition-all"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-28 rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  href={`/categories/${cat._id}`}
                  className="group flex flex-col items-center gap-3 p-4 bg-card border border-border rounded-xl hover:border-primary hover:shadow-md transition-all"
                >
                  <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-border group-hover:ring-primary transition-all">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-sm font-medium text-center">{cat.name}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Top Rated Products</h2>
              <p className="text-muted-foreground mt-1">Loved by our customers</p>
            </div>
            <Link
              href="/products"
              className="flex items-center gap-1 text-primary font-medium hover:gap-2 transition-all"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <ProductGridSkeleton count={8} />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Brands */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Popular Brands</h2>
              <p className="text-muted-foreground mt-1">Trusted names you love</p>
            </div>
            <Link
              href="/brands"
              className="flex items-center gap-1 text-primary font-medium hover:gap-2 transition-all"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-20 rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {brands.map((brand) => (
                <Link
                  key={brand._id}
                  href={`/brands/${brand._id}`}
                  className="group flex flex-col items-center gap-2 p-3 bg-card border border-border rounded-xl hover:border-primary hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 relative overflow-hidden">
                    <Image
                      src={brand.image}
                      alt={brand.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-xs font-medium text-center text-muted-foreground group-hover:text-foreground transition-colors">
                    {brand.name}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to start shopping?</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Join thousands of happy customers and discover amazing deals every day.
          </p>
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            Get Started Today
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </MainLayout>
  );
}
