"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { authAPI } from "@/lib/api";
import { Loader2, Mail, ArrowLeft, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const emailSchema = z.object({ email: z.string().email("Invalid email") });
const codeSchema = z.object({ resetCode: z.string().length(6, "Code must be 6 digits") });
const passwordSchema = z
  .object({
    newPassword: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type Step = "email" | "code" | "password" | "done";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");

  const emailForm = useForm<z.infer<typeof emailSchema>>({ resolver: zodResolver(emailSchema) });
  const codeForm = useForm<z.infer<typeof codeSchema>>({ resolver: zodResolver(codeSchema) });
  const passwordForm = useForm<z.infer<typeof passwordSchema>>({ resolver: zodResolver(passwordSchema) });

  const onEmailSubmit = async (data: z.infer<typeof emailSchema>) => {
    try {
      await authAPI.forgotPassword(data.email);
      setEmail(data.email);
      setStep("code");
      toast.success("Reset code sent to your email!");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Email not found");
    }
  };

  const onCodeSubmit = async (data: z.infer<typeof codeSchema>) => {
    try {
      await authAPI.verifyResetCode(data.resetCode);
      setStep("password");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Invalid code");
    }
  };

  const onPasswordSubmit = async (data: z.infer<typeof passwordSchema>) => {
    try {
      await authAPI.resetPassword({ email, newPassword: data.newPassword });
      setStep("done");
      toast.success("Password reset successfully!");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Reset failed");
    }
  };

  const steps = ["email", "code", "password"];
  const currentStepIdx = steps.indexOf(step);

  if (step === "done") {
    return (
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <CheckCircle className="w-16 h-16 text-green-500" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Password Reset!</h2>
        <p className="text-muted-foreground mb-6">Your password has been successfully updated.</p>
        <button
          onClick={() => router.push("/auth/login")}
          className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90"
        >
          Back to Login
        </button>
      </div>
    );
  }

  return (
    <div>
      <Link href="/auth/login" className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 text-sm">
        <ArrowLeft className="w-4 h-4" /> Back to login
      </Link>

      <h2 className="text-3xl font-bold mb-2">Reset Password</h2>
      <p className="text-muted-foreground mb-2">
        {step === "email" && "Enter your email to receive a reset code"}
        {step === "code" && `Enter the 6-digit code sent to ${email}`}
        {step === "password" && "Enter your new password"}
      </p>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                i <= currentStepIdx
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {i + 1}
            </div>
            {i < steps.length - 1 && (
              <div className={`h-0.5 w-8 ${i < currentStepIdx ? "bg-primary" : "bg-muted"}`} />
            )}
          </div>
        ))}
      </div>

      {step === "email" && (
        <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                {...emailForm.register("email")}
                type="email"
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            {emailForm.formState.errors.email && (
              <p className="text-destructive text-xs mt-1">{emailForm.formState.errors.email.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={emailForm.formState.isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {emailForm.formState.isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            Send Reset Code
          </button>
        </form>
      )}

      {step === "code" && (
        <form onSubmit={codeForm.handleSubmit(onCodeSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Reset Code</label>
            <input
              {...codeForm.register("resetCode")}
              type="text"
              placeholder="000000"
              maxLength={6}
              className="w-full px-4 py-3 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring text-center text-2xl tracking-widest"
            />
            {codeForm.formState.errors.resetCode && (
              <p className="text-destructive text-xs mt-1">{codeForm.formState.errors.resetCode.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={codeForm.formState.isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {codeForm.formState.isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            Verify Code
          </button>
        </form>
      )}

      {step === "password" && (
        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
          {(["newPassword", "confirmPassword"] as const).map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium mb-2">
                {field === "newPassword" ? "New Password" : "Confirm Password"}
              </label>
              <input
                {...passwordForm.register(field)}
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {passwordForm.formState.errors[field] && (
                <p className="text-destructive text-xs mt-1">{passwordForm.formState.errors[field]?.message}</p>
              )}
            </div>
          ))}
          <button
            type="submit"
            disabled={passwordForm.formState.isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {passwordForm.formState.isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            Reset Password
          </button>
        </form>
      )}
    </div>
  );
}
