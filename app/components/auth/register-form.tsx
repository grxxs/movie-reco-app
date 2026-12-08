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
    <div className="p-2.5 flex justify-center items-center h-full">
      <form
        action={action}
        className="flex flex-col gap-2 w-96 py-8 px-4 rounded bg-card items-center justify-center"
      >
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
          {state?.errors?.email && (
            <p className="text-xs text-danger self-start">
              {state.errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="username" className="text-sm">
            Nazwa użytkownika
          </label>
          <Input
            type="text"
            id="username"
            name="username"
            placeholder="Nazwa użytkownika"
            defaultValue={state?.username}
            autoComplete="username"
          />
          {state?.errors?.username && (
            <p className="text-xs text-danger self-start">
              {state.errors.username}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="password" className="text-sm">
            Hasło
          </label>
          <PasswordInput
            id="password"
            name="password"
            placeholder="Hasło"
            autoComplete="new-password"
          />
          <ul className="list-disc self-start px-2.5">
            {state?.errors?.password &&
              state?.errors?.password.map((error) => (
                <li className="text-xs text-danger" key={error}>
                  {error}
                </li>
              ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="confirmPassword" className="text-sm">
            Powtórz hasło
          </label>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Powtórz hasło"
            autoComplete="new-password"
          />
          {state?.errors?.confirmPassword && (
            <p className="text-xs text-danger self-start">
              {state.errors.confirmPassword}
            </p>
          )}
          {state?.message && (
            <p className="text-xs text-danger self-start">{state.message}</p>
          )}
        </div>

        <Button type="submit" className="w-1/2" disabled={pending}>
          {pending ? "Rejestracja..." : "Zarejestruj"}
        </Button>
        <p className="text-xs">
          Masz już konto?{" "}
          <Link href="/login" className="text-accent">
            Zaloguj się
          </Link>
        </p>
      </form>
    </div>
  );
}
