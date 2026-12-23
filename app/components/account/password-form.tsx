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
    <form action={action} className="flex flex-col gap-4 max-w-md">
      <div className="flex flex-col gap-1">
        <label
          htmlFor="currentPassword"
          className="text-xs font-semibold uppercase tracking-wide text-muted"
        >
          Obecne hasło
        </label>
        <PasswordInput
          id="currentPassword"
          name="currentPassword"
          autoComplete="current-password"
        />
        {state?.errors?.currentPassword && (
          <p role="alert" className="text-sm text-danger">
            {state.errors.currentPassword}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label
          htmlFor="newPassword"
          className="text-xs font-semibold uppercase tracking-wide text-muted"
        >
          Nowe hasło
        </label>
        <PasswordInput
          id="newPassword"
          name="newPassword"
          autoComplete="new-password"
        />
        <p className="text-sm text-muted">
          Minimum 8 znaków, w tym litera, cyfra i znak specjalny
        </p>
        {state?.errors?.newPassword && (
          <div role="alert">
            <ul className="list-disc pl-5">
              {state.errors.newPassword.map((error) => (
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
          Powtórz nowe hasło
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
        <p role="alert" className="text-sm text-muted">
          {state.message}
        </p>
      )}
      <Button type="submit" className="self-start" disabled={pending}>
        {pending ? "Zapisywanie..." : "Zapisz hasło"}
      </Button>
    </form>
  );
}
