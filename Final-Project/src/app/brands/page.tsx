"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { brandsAPI } from "@/lib/api";
import { Brand } from "@/types";
import MainLayout from "@/components/layout/MainLayout";
import { Skeleton } from "@/components/shared/Skeleton";
import { Award } from "lucide-react";

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    brandsAPI.getAll().then((r) => {
      setBrands(r.data.data);
      setLoading(false);
    });
  }, []);

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Award className="w-6 h-6 text-primary" />
            <h1 className="text-3xl font-bold">Brands</h1>
          </div>
          <p className="text-muted-foreground">Shop your favorite brands</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {brands.map((brand) => (
              <Link
                key={brand._id}
                href={`/brands/${brand._id}`}
                className="group flex flex-col items-center gap-3 p-5 bg-card border border-border rounded-2xl hover:border-primary hover:shadow-md transition-all"
              >
                <div className="relative w-16 h-16">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    className="object-contain group-hover:scale-110 transition-transform"
                  />
                </div>
                <span className="text-sm font-medium text-center">{brand.name}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
