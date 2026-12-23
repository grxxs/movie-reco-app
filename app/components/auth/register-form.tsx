"use client";

import { register } from "@/app/lib/actions/register";
import { useActionState } from "react";
import { RegisterFormState } from "@/app/lib/definitions";
import Button from "../ui/button";
import Input from "../ui/input";
import Link from "next/link";
import PasswordInput from "../ui/password-input";

export default function RegisterForm() {
  const initialState: RegisterFormState = { message: null, errors: {} };
  const [state, action, pending] = useActionState(register, initialState);
  return (
    <form action={action} className="flex flex-col gap-5 w-full max-w-sm">
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold">Załóż konto</h1>
        <p className="mt-2 text-muted">
          Zbieraj filmy i seriale w jednym miejscu, oceniaj je i dostawaj
          rekomendacje.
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
          htmlFor="username"
          className="text-xs font-semibold uppercase tracking-wide text-muted"
        >
          Nazwa użytkownika
        </label>
        <Input
          type="text"
          id="username"
          name="username"
          defaultValue={state?.username}
          autoComplete="username"
        />
        {state?.errors?.username && (
          <p role="alert" className="text-sm text-danger">
            {state.errors.username}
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
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
        />
        {state?.errors?.password && (
          <div role="alert">
            <ul className="list-disc pl-5">
              {state.errors.password.map((error) => (
                <li className="text-sm text-danger" key={error}>
                  {error}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="confirmPassword"
          className="text-xs font-semibold uppercase tracking-wide text-muted"
        >
          Powtórz hasło
        </label>
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          autoComplete="new-password"
        />
        {state?.errors?.confirmPassword && (
          <p role="alert" className="text-sm text-danger">
            {state.errors.confirmPassword}
          </p>
        )}
      </div>

      {state?.message && (
        <p role="alert" className="text-sm text-danger">
          {state.message}
        </p>
      )}

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Rejestracja..." : "Zarejestruj"}
      </Button>
      <p className="text-sm text-muted">
        Masz już konto?{" "}
        <Link
          href="/login"
          className="text-accent hover:text-accent-hover transition-colors duration-200"
        >
          Zaloguj się
        </Link>
      </p>
    </form>
  );
}
