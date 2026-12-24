"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { signUpSchema } from "@/actions/schemas";
import { signUp } from "@/actions/sign-up";
import ErrorMessage from "./ErrorMessage";

type SignUpValues = z.infer<typeof signUpSchema>;

export default function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
  });

  const { mutate, error, isPending } = useMutation({
    mutationFn: async (values: SignUpValues) => {
      const result = await signUp(values);
      if (result?.error) throw new Error(result.error);
    },
  });

  return (
    <form
      onSubmit={handleSubmit((values) => mutate(values))}
      className="form"
      noValidate
    >
      <label className="form-field">
        Email
        <input type="email" {...register("email")} />
        <ErrorMessage message={errors.email?.message} />
      </label>

      <label className="form-field">
        Username
        <input type="text" {...register("username")} />
        <ErrorMessage message={errors.username?.message} />
      </label>

      <label className="form-field">
        Password
        <input type="password" {...register("password")} />
        <ErrorMessage message={errors.password?.message} />
      </label>

      <ErrorMessage message={error?.message} />

      <button type="submit" className="btn btn-primary" disabled={isPending}>
        {isPending ? "Signing up..." : "Sign up"}
      </button>
    </form>
  );
}
