"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockDelay } from "@/lib/mock/delay";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.51 5.51 0 0 1-2.39 3.62v3h3.86c2.26-2.08 3.58-5.15 3.58-8.65z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.92l-3.86-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.28v3.09A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.27a7.2 7.2 0 0 1 0-4.54v-3.1H1.28a12 12 0 0 0 0 10.74z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.94 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.63l3.99 3.1C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-foreground">
      <path d="M16.365 1.43c0 1.14-.42 2.15-1.26 3.03-.94.99-1.99 1.55-3.03 1.44-.11-1.12.44-2.24 1.28-3.06.85-.84 2.13-1.44 3.01-1.41zm3.68 17.09c-.63 1.44-.93 2.08-1.74 3.36-1.13 1.78-2.73 4.01-4.71 4.03-1.76.02-2.21-1.16-4.6-1.15-2.38.01-2.88 1.17-4.64 1.15-1.98-.02-3.5-2.02-4.63-3.8-3.17-4.96-3.5-10.78-1.55-13.87 1.39-2.2 3.58-3.48 5.63-3.48 2.09 0 3.4 1.15 5.13 1.15 1.68 0 2.7-1.15 5.12-1.15 1.83 0 3.77.99 5.15 2.71-4.53 2.48-3.79 8.93.84 10.05z" />
    </svg>
  );
}

export function SocialButtons() {
  const router = useRouter();
  const [loading, setLoading] = useState<"google" | "apple" | null>(null);

  async function handleClick(provider: "google" | "apple") {
    setLoading(provider);
    await mockDelay(900);
    toast.success(`Signed in with ${provider === "google" ? "Google" : "Apple"}`);
    router.push("/dashboard");
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      <Button
        variant="outline"
        className="h-9"
        disabled={loading !== null}
        onClick={() => handleClick("google")}
      >
        {loading === "google" ? <Loader2 className="size-4 animate-spin" /> : <GoogleIcon />}
        Google
      </Button>
      <Button
        variant="outline"
        className="h-9"
        disabled={loading !== null}
        onClick={() => handleClick("apple")}
      >
        {loading === "apple" ? <Loader2 className="size-4 animate-spin" /> : <AppleIcon />}
        Apple
      </Button>
    </div>
  );
}
