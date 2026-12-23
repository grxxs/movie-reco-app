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
    <form action={action} className="flex flex-col gap-5 w-full max-w-sm">
      <input type="hidden" name="next" value={next} />
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold">Witaj ponownie</h1>
        <p className="mt-2 text-muted">
          Zaloguj się, żeby wrócić do swojej listy i rekomendacji.
        </p>
      </div>
      <div className="flex flex-col gap-1">
        <label
          htmlFor="email"
          className="text-xs font-semibold uppercase tracking-wide text-muted"
        >
          Email
        </label>
        <Input
          type="text"
          id="email"
          name="email"
          defaultValue={state?.email}
          autoComplete="email"
        />
        {state?.errors?.email && (
          <p role="alert" className="text-sm text-danger">
            {state.errors.email}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label
          htmlFor="password"
          className="text-xs font-semibold uppercase tracking-wide text-muted"
        >
          Hasło
        </label>
        <Input
          type="password"
          id="password"
          name="password"
          autoComplete="current-password"
        />
        {state?.errors?.password && (
          <p role="alert" className="text-sm text-danger">
            {state.errors.password}
          </p>
        )}
      </div>
      {state?.message && (
        <p role="alert" className="text-sm text-danger">
          {state.message}
        </p>
      )}
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Logowanie..." : "Zaloguj"}
      </Button>
      <p className="text-sm text-muted">
        Nie masz konta?{" "}
        <Link
          href="/register"
          className="text-accent hover:text-accent-hover transition-colors duration-200"
        >
          Zarejestruj się
        </Link>
      </p>
    </form>
  );
}
