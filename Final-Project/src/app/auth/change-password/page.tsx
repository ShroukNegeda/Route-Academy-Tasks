"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { authAPI } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import {
  Loader2,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  CheckCircle2,
  ShieldCheck,
  Check,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const schema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    password: z
      .string()
      .min(8, "At least 8 characters")
      .regex(/[A-Z]/, "At least one uppercase letter")
      .regex(/[0-9]/, "At least one number"),
    rePassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((d) => d.password === d.rePassword, {
    message: "Passwords don't match",
    path: ["rePassword"],
  });

type FormData = z.infer<typeof schema>;

const strengthRules = [
  { label: "At least 8 characters", test: (v: string) => v.length >= 8 },
  { label: "One uppercase letter",  test: (v: string) => /[A-Z]/.test(v) },
  { label: "One number",            test: (v: string) => /[0-9]/.test(v) },
];

export default function ChangePasswordPage() {
  const { logout, isAuthenticated } = useAuth();
  const router = useRouter();
  const [show, setShow] = useState({ current: false, new: false, confirm: false });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) router.push("/auth/login");
  }, [isAuthenticated]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const watchedNew = watch("password", "");

  const onSubmit = async (data: FormData) => {
    try {
      await authAPI.changePassword(data);
      setSuccess(true);
      setTimeout(() => {
        logout();
        router.push("/auth/login");
      }, 2500);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to change password");
    }
  };

  const passedRules = strengthRules.filter((r) => r.test(watchedNew)).length;
  const strengthPercent = (passedRules / strengthRules.length) * 100;
  const strengthColor =
    passedRules === 0 ? "bg-border" :
    passedRules === 1 ? "bg-destructive" :
    passedRules === 2 ? "bg-yellow-500" : "bg-green-500";
  const strengthLabel =
    passedRules === 0 ? "" :
    passedRules === 1 ? "Weak" :
    passedRules === 2 ? "Fair" : "Strong";

  /* ── Success screen ── */
  if (success) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-8">
        <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center mb-5">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Password Updated!</h2>
        <p className="text-muted-foreground text-sm mb-6">
          Your password has been changed. Redirecting to login…
        </p>
        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full"
            style={{ animation: "shrink 2.5s linear forwards", width: "100%" }}
          />
        </div>
      </div>
    );
  }

  /* ── Form ── */
  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-7">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <ShieldCheck className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Change Password</h1>
          <p className="text-sm text-muted-foreground">Keep your account secure</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

        {/* Current password */}
        <div>
          <label className="block text-sm font-medium mb-2">Current Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              {...register("currentPassword")}
              type={show.current ? "text" : "password"}
              placeholder="Enter current password"
              className={cn(
                "w-full pl-10 pr-10 py-3 bg-background border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-colors",
                errors.currentPassword ? "border-destructive" : "border-input"
              )}
            />
            <button
              type="button"
              onClick={() => setShow((s) => ({ ...s, current: !s.current }))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {show.current ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.currentPassword && (
            <p className="text-destructive text-xs mt-1.5 flex items-center gap-1">
              <X className="w-3 h-3" /> {errors.currentPassword.message}
            </p>
          )}
        </div>

        <div className="border-t border-dashed border-border" />

        {/* New password */}
        <div>
          <label className="block text-sm font-medium mb-2">New Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              {...register("password")}
              type={show.new ? "text" : "password"}
              placeholder="Enter new password"
              className={cn(
                "w-full pl-10 pr-10 py-3 bg-background border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-colors",
                errors.password ? "border-destructive" : "border-input"
              )}
            />
            <button
              type="button"
              onClick={() => setShow((s) => ({ ...s, new: !s.new }))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {show.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-destructive text-xs mt-1.5 flex items-center gap-1">
              <X className="w-3 h-3" /> {errors.password.message}
            </p>
          )}

          {/* Strength meter */}
          {watchedNew.length > 0 && (
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Strength</span>
                <span className={cn(
                  "font-medium",
                  passedRules === 1 && "text-destructive",
                  passedRules === 2 && "text-yellow-500",
                  passedRules === 3 && "text-green-500"
                )}>
                  {strengthLabel}
                </span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={cn("h-full rounded-full transition-all duration-300", strengthColor)}
                  style={{ width: `${strengthPercent}%` }}
                />
              </div>
              <ul className="space-y-1 pt-0.5">
                {strengthRules.map((rule) => {
                  const passed = rule.test(watchedNew);
                  return (
                    <li key={rule.label} className={cn("flex items-center gap-2 text-xs transition-colors", passed ? "text-green-600 dark:text-green-400" : "text-muted-foreground")}>
                      {passed
                        ? <Check className="w-3.5 h-3.5 flex-shrink-0" />
                        : <X className="w-3.5 h-3.5 flex-shrink-0 opacity-40" />}
                      {rule.label}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Confirm password */}
        <div>
          <label className="block text-sm font-medium mb-2">Confirm New Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              {...register("rePassword")}
              type={show.confirm ? "text" : "password"}
              placeholder="Repeat new password"
              className={cn(
                "w-full pl-10 pr-10 py-3 bg-background border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-colors",
                errors.rePassword ? "border-destructive" : "border-input"
              )}
            />
            <button
              type="button"
              onClick={() => setShow((s) => ({ ...s, confirm: !s.confirm }))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {show.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.rePassword && (
            <p className="text-destructive text-xs mt-1.5 flex items-center gap-1">
              <X className="w-3 h-3" /> {errors.rePassword.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {isSubmitting
            ? <Loader2 className="w-4 h-4 animate-spin" />
            : <KeyRound className="w-4 h-4" />}
          {isSubmitting ? "Updating…" : "Update Password"}
        </button>
      </form>

      <p className="text-center text-xs text-muted-foreground mt-5">
        You'll be logged out after changing your password.
      </p>
    </div>
  );
}
