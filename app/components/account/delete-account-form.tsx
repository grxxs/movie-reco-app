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
    <form action={action} className="flex flex-col gap-2">
      <h2 className="font-bold text-danger">Usuń konto</h2>
      <p className="text-sm text-muted">
        Usunięcie konta jest nieodwracalne. Razem z kontem znikną Twoja lista i
        oceny.
      </p>
      <label htmlFor="deletePassword" className="text-sm">
        Hasło
      </label>
      <PasswordInput
        id="deletePassword"
        name="password"
        autoComplete="current-password"
      />
      {state?.errors?.password && (
        <p className="text-xs text-danger">{state.errors.password}</p>
      )}
      {state?.message && (
        <p className="text-xs text-danger">{state.message}</p>
      )}
      <Button
        type="submit"
        variant="danger"
        size="sm"
        disabled={pending}
        className="self-start mt-1"
      >
        {pending ? "Usuwanie..." : "Usuń konto"}
      </Button>
    </form>
  );
}
