"use client";

import { login } from "@/app/lib/actions/login";
import { useActionState } from "react";
import { LogInFormState } from "@/app/lib/definitions";
import Button from "@/app/components/ui/button";
import Input from "@/app/components/ui/input";
import Link from "next/link";

export default function LoginForm({ next }: { next: string }) {
  const initialState: LogInFormState = { message: null, errors: {} };
  const [state, action, pending] = useActionState(login, initialState);
  return (
    <div className="p-2.5 flex justify-center items-center h-full">
      <form
        action={action}
        className="flex flex-col gap-2 w-96 py-8 px-4 rounded bg-card items-center justify-center"
      >
        <input type="hidden" name="next" value={next} />
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="email" className="text-sm">
            Email
          </label>
          <Input
            type="text"
            id="email"
            name="email"
            placeholder="Email"
            defaultValue={state?.email}
            autoComplete="email"
          />
        </div>
        {state?.errors?.email && (
          <p className="text-xs text-danger">{state.errors.email}</p>
        )}
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="password" className="text-sm">
            Hasło
          </label>
          <Input
            type="password"
            id="password"
            name="password"
            placeholder="Hasło"
            autoComplete="current-password"
          />
        </div>
        {state?.errors?.password && (
          <p className="text-xs text-danger">{state.errors.password}</p>
        )}
        {state?.message && (
          <p className="text-xs text-danger">{state.message}</p>
        )}

        <Button type="submit" className="w-1/2" disabled={pending}>
          {pending ? "Logowanie..." : "Zaloguj"}
        </Button>
        <p className="text-xs">
          Nie masz konta?{" "}
          <Link href="/register" className="text-accent">
            Zarejestruj się
          </Link>
        </p>
      </form>
    </div>
  );
}
