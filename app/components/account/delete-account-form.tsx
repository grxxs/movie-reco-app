"use client";

import { useActionState } from "react";
import { deleteAccount } from "@/app/lib/actions/delete-account";
import { DeleteAccountFormState } from "@/app/lib/definitions";
import Button from "../ui/button";
import PasswordInput from "../ui/password-input";

export default function DeleteAccountForm() {
  const initialState: DeleteAccountFormState = { errors: {}, message: null };
  const [state, action, pending] = useActionState(deleteAccount, initialState);

  return (
    <form action={action} className="flex flex-col gap-4 max-w-md">
      <div className="flex flex-col gap-1">
        <label
          htmlFor="deletePassword"
          className="text-xs font-semibold uppercase tracking-wide text-muted"
        >
          Hasło
        </label>
        <PasswordInput
          id="deletePassword"
          name="password"
          autoComplete="current-password"
        />
        <p className="text-sm text-muted">
          Wpisz hasło, aby potwierdzić usunięcie konta
        </p>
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
      <Button
        type="submit"
        variant="danger"
        disabled={pending}
        className="self-start"
      >
        {pending ? "Usuwanie..." : "Usuń konto"}
      </Button>
    </form>
  );
}
