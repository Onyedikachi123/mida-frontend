import type { Metadata } from "next";
import Link from "next/link";
import { SignUpForm } from "@/features/auth/components/sign-up-form";
import { SocialButtons } from "@/features/auth/components/social-buttons";

export const metadata: Metadata = {
  title: "Start your free trial",
};

export default function SignUpPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Start your free trial</h1>
        <p className="text-sm text-muted-foreground">500 free images, no card required.</p>
      </div>
      <SocialButtons />
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <div className="h-px flex-1 bg-border" />
        or continue with email
        <div className="h-px flex-1 bg-border" />
      </div>
      <SignUpForm />
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-medium text-primary-dark hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
