"use client";

import { useActionState } from "react";
import { deleteAccount } from "@/app/lib/actions/delete-account";
import { DeleteAccountFormState } from "@/app/lib/definitions";
import PasswordInput from "../ui/password-input";

export default function DeleteAccountForm() {
  const initialState: DeleteAccountFormState = { errors: {}, message: null };
  const [state, action, pending] = useActionState(deleteAccount, initialState);

  return (
    <form action={action} className="flex flex-col gap-2">
      <h2 className="font-bold text-red-600">Usuń konto</h2>
      <p className="text-sm text-gray-600">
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
        <p className="text-xs text-red-500">{state.errors.password}</p>
      )}
      {state?.message && (
        <p className="text-xs text-red-500">{state.message}</p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="self-start mt-1 py-1 px-3 text-xs font-bold rounded text-white bg-red-600 hover:bg-red-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 ease-in-out"
      >
        {pending ? "Usuwanie..." : "Usuń konto"}
      </button>
    </form>
  );
}
