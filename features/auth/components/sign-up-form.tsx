"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Building2, Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { mockDelay } from "@/lib/mock/delay";

const schema = z.object({
  name: z.string().min(2, "Enter your full name"),
  studio: z.string().min(2, "Enter your studio or business name"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  agree: z.boolean().refine((v) => v, "You must accept the terms to continue"),
});

type FormValues = z.infer<typeof schema>;

export function SignUpForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", studio: "", email: "", password: "", agree: false },
  });

  async function onSubmit(values: FormValues) {
    await mockDelay(900);
    toast.success(`Welcome to Mida.ai, ${values.name.split(" ")[0]} — your 500-image trial is active.`);
    router.push("/dashboard");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name">Full name</Label>
        <InputGroup>
          <InputGroupAddon>
            <User />
          </InputGroupAddon>
          <InputGroupInput id="name" placeholder="Maren Ostrom" {...register("name")} />
        </InputGroup>
        {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="studio">Studio name</Label>
        <InputGroup>
          <InputGroupAddon>
            <Building2 />
          </InputGroupAddon>
          <InputGroupInput id="studio" placeholder="Northlight Photography" {...register("studio")} />
        </InputGroup>
        {errors.studio && <p className="text-xs text-destructive">{errors.studio.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">Email</Label>
        <InputGroup>
          <InputGroupAddon>
            <Mail />
          </InputGroupAddon>
          <InputGroupInput id="email" type="email" placeholder="you@studio.com" {...register("email")} />
        </InputGroup>
        {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="password">Password</Label>
        <InputGroup>
          <InputGroupAddon>
            <Lock />
          </InputGroupAddon>
          <InputGroupInput
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="At least 8 characters"
            {...register("password")}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton onClick={() => setShowPassword((v) => !v)}>
              {showPassword ? <EyeOff /> : <Eye />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
      </div>

      <div className="flex flex-col gap-1">
        <label className="flex items-start gap-2 text-sm text-muted-foreground">
          <Controller
            name="agree"
            control={control}
            render={({ field }) => (
              <Checkbox
                className="mt-0.5"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            )}
          />
          I agree to the Terms of Service and Privacy Policy
        </label>
        {errors.agree && <p className="text-xs text-destructive">{errors.agree.message}</p>}
      </div>

      <Button type="submit" className="glow-ring h-9" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        Start free trial
      </Button>
    </form>
  );
}
