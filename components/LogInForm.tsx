"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { logInSchema } from "@/actions/schemas";
import { logIn } from "@/actions/log-in";
import ErrorMessage from "./ErrorMessage";

type LogInValues = z.infer<typeof logInSchema>;

export default function LogInForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LogInValues>({
    resolver: zodResolver(logInSchema),
  });

  const { mutate, error, isPending } = useMutation({
    mutationFn: async (values: LogInValues) => {
      const result = await logIn(values);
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
        Password
        <input type="password" {...register("password")} />
        <ErrorMessage message={errors.password?.message} />
      </label>

      <ErrorMessage message={error?.message} />

      <button type="submit" className="btn btn-primary" disabled={isPending}>
        {isPending ? "Logging in..." : "Log in"}
      </button>
    </form>
  );
}
