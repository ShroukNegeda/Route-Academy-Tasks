import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-primary/70 flex-col items-center justify-center p-12 text-primary-foreground">
        <div className="max-w-md">
          <Link href="/" className="flex items-center gap-3 mb-12">
            <ShoppingBag className="w-10 h-10" />
            <span className="text-3xl font-bold">FreshCart</span>
          </Link>
          <h1 className="text-4xl font-bold mb-6">
            Your favorite products, delivered to your door
          </h1>
          <p className="text-lg opacity-80 mb-8">
            Shop from thousands of products across every category. 
            Secure payments, fast delivery, easy returns.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: "10K+", label: "Products" },
              { value: "50K+", label: "Customers" },
              { value: "99%", label: "Satisfaction" },
            ].map(({ value, label }) => (
              <div key={label} className="bg-white/10 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold">{value}</div>
                <div className="text-sm opacity-70">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link href="/" className="flex lg:hidden items-center gap-2 mb-8 text-primary font-bold text-xl">
            <ShoppingBag className="w-6 h-6" />
            FreshCart
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
