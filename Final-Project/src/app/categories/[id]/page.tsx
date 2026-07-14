"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { categoriesAPI, productsAPI } from "@/lib/api";
import { Category, Product } from "@/types";
import ProductCard from "@/components/features/products/ProductCard";
import { ProductGridSkeleton, Skeleton } from "@/components/shared/Skeleton";
import MainLayout from "@/components/layout/MainLayout";
import { ArrowLeft } from "lucide-react";

export default function CategoryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      categoriesAPI.getById(id),
      productsAPI.getAll({ "category[in]": id, limit: 50 } as any),
    ]).then(([catRes, prodRes]) => {
      setCategory(catRes.data.data);
      setProducts(prodRes.data.data);
      setLoading(false);
    });
  }, [id]);

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/categories" className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> All Categories
        </Link>

        {loading ? (
          <div className="mb-10">
            <Skeleton className="h-10 w-48 mb-2" />
            <Skeleton className="h-4 w-32" />
          </div>
        ) : category && (
          <div className="flex items-center gap-5 mb-10 p-6 bg-card border border-border rounded-2xl">
            <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
              <Image src={category.image} alt={category.name} fill className="object-cover" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{category.name}</h1>
              <p className="text-muted-foreground mt-1">{products.length} products found</p>
            </div>
          </div>
        )}

        {loading ? (
          <ProductGridSkeleton count={8} />
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl font-bold mb-2">No products in this category</p>
            <Link href="/products" className="text-primary hover:underline">Browse all products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
