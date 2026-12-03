"use client";

import { useActionState } from "react";
import { changePassword } from "@/app/lib/actions/change-password";
import { ChangePasswordFormState } from "@/app/lib/definitions";
import Button from "../ui/button";
import PasswordInput from "../ui/password-input";

export default function PasswordForm() {
  const initialState: ChangePasswordFormState = { errors: {}, message: null };
  const [state, action, pending] = useActionState(changePassword, initialState);

  return (
    <form action={action} className="flex flex-col gap-2">
      <h2 className="font-bold">Hasło</h2>
      <label htmlFor="currentPassword" className="text-sm">
        Obecne hasło
      </label>
      <PasswordInput
        id="currentPassword"
        name="currentPassword"
        autoComplete="current-password"
      />
      {state?.errors?.currentPassword && (
        <p className="text-xs text-red-500">{state.errors.currentPassword}</p>
      )}
      <label htmlFor="newPassword" className="text-sm">
        Nowe hasło
      </label>
      <PasswordInput
        id="newPassword"
        name="newPassword"
        autoComplete="new-password"
      />
      <ul className="list-disc px-2.5">
        {state?.errors?.newPassword &&
          state.errors.newPassword.map((error) => (
            <li className="text-xs text-red-500" key={error}>
              {error}
            </li>
          ))}
      </ul>
      <label htmlFor="confirmPassword" className="text-sm">
        Powtórz nowe hasło
      </label>
      <PasswordInput
        id="confirmPassword"
        name="confirmPassword"
        autoComplete="new-password"
      />
      {state?.errors?.confirmPassword && (
        <p className="text-xs text-red-500">{state.errors.confirmPassword}</p>
      )}
      {state?.message && (
        <p className="text-xs text-gray-600">{state.message}</p>
      )}
      <Button
        type="submit"
        size="sm"
        className="self-start mt-1"
        disabled={pending}
      >
        {pending ? "Zapisywanie..." : "Zmień hasło"}
      </Button>
    </form>
  );
}
