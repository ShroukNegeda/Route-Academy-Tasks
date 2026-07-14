"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { addressesAPI } from "@/lib/api";
import { Address } from "@/types";
import { useAuth } from "@/context/AuthContext";
import MainLayout from "@/components/layout/MainLayout";
import {
  MapPin,
  Phone,
  Building,
  Plus,
  Trash2,
  Edit2,
  Home,
  Loader2,
  X,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const schema = z.object({
  alias: z.string().min(2, "Alias is required (e.g. Home, Work)"),
  details: z.string().min(5, "Enter full address details"),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, "Invalid phone number"),
  city: z.string().min(2, "City is required"),
  postalCode: z.string().min(4, "Postal code is required"),
});

type FormData = z.infer<typeof schema>;

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const fetchAddresses = async () => {
    addressesAPI.get().then((r) => {
      setAddresses(r.data.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    if (!isAuthenticated) { router.push("/auth/login"); return; }
    fetchAddresses();
  }, [isAuthenticated]);

  const onSubmit = async (data: FormData) => {
    try {
      if (editingId) {
        await addressesAPI.update(editingId, data);
        toast.success("Address updated!");
      } else {
        await addressesAPI.add(data);
        toast.success("Address added!");
      }
      await fetchAddresses();
      reset();
      setShowForm(false);
      setEditingId(null);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to save address");
    }
  };

  const handleEdit = (address: Address) => {
    setEditingId(address._id);
    reset({
      alias: address.alias,
      details: address.details,
      phone: address.phone,
      city: address.city,
      postalCode: address.postalCode,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await addressesAPI.remove(id);
      setAddresses((prev) => prev.filter((a) => a._id !== id));
      toast.success("Address removed");
    } catch {
      toast.error("Failed to delete address");
    }
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditingId(null);
    reset();
  };

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Home className="w-8 h-8" />
              My Addresses
            </h1>
            <p className="text-muted-foreground mt-1">Manage your delivery addresses</p>
          </div>
          <button
            onClick={() => { setShowForm(true); setEditingId(null); reset(); }}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            Add New
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-card border border-border rounded-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-lg">
                {editingId ? "Edit Address" : "Add New Address"}
              </h2>
              <button onClick={cancelForm} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1.5">Label (Alias)</label>
                <input
                  {...register("alias")}
                  placeholder="e.g. Home, Work, Parents..."
                  className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {errors.alias && <p className="text-destructive text-xs mt-1">{errors.alias.message}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1.5">Address Details</label>
                <textarea
                  {...register("details")}
                  rows={2}
                  placeholder="Building, street, area..."
                  className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
                {errors.details && <p className="text-destructive text-xs mt-1">{errors.details.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Phone</label>
                <input
                  {...register("phone")}
                  placeholder="01xxxxxxxxx"
                  className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">City</label>
                <input
                  {...register("city")}
                  placeholder="Cairo"
                  className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {errors.city && <p className="text-destructive text-xs mt-1">{errors.city.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Postal Code</label>
                <input
                  {...register("postalCode")}
                  placeholder="12345"
                  className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {errors.postalCode && <p className="text-destructive text-xs mt-1">{errors.postalCode.message}</p>}
              </div>

              <div className="md:col-span-2 flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-medium hover:opacity-90 disabled:opacity-50"
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                  {editingId ? "Update Address" : "Save Address"}
                </button>
                <button
                  type="button"
                  onClick={cancelForm}
                  className="px-5 py-2.5 border border-border rounded-lg font-medium hover:bg-accent transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Addresses list */}
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : addresses.length === 0 ? (
          <div className="text-center py-20 bg-muted/30 rounded-2xl">
            <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">No addresses saved</h2>
            <p className="text-muted-foreground">Add an address to speed up checkout</p>
          </div>
        ) : (
          <div className="space-y-4">
            {addresses.map((address) => (
              <div
                key={address._id}
                className="bg-card border border-border rounded-xl p-5 flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-xl mt-0.5">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold">{address.alias}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{address.details}</p>
                    <div className="flex items-center gap-4 mt-1.5 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Building className="w-3 h-3" /> {address.city}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {address.phone}
                      </span>
                      <span>ZIP: {address.postalCode}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleEdit(address)}
                    className="p-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(address._id)}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
