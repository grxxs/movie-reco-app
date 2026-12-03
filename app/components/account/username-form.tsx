"use client";

import { useActionState } from "react";
import { changeUsername } from "@/app/lib/actions/change-username";
import { ChangeUsernameFormState } from "@/app/lib/definitions";
import Button from "../ui/button";

export default function UsernameForm({ username }: { username: string }) {
  const initialState: ChangeUsernameFormState = { errors: {}, message: null };
  const [state, action, pending] = useActionState(changeUsername, initialState);

  return (
    <form action={action} className="flex flex-col gap-2">
      <h2 className="font-bold">Nazwa użytkownika</h2>
      <label htmlFor="username" className="text-sm">
        Nowa nazwa użytkownika
      </label>
      <input
        type="text"
        id="username"
        name="username"
        defaultValue={state?.username ?? username}
        className="border border-gray-300 py-1 px-2 rounded text-sm"
        autoComplete="username"
      />
      {state?.errors?.username && (
        <p className="text-xs text-red-500">{state.errors.username}</p>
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
        {pending ? "Zapisywanie..." : "Zmień nazwę"}
      </Button>
    </form>
  );
}
