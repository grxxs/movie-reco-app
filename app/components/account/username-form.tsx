"use client";

import { useActionState } from "react";
import { changeUsername } from "@/app/lib/actions/change-username";
import { ChangeUsernameFormState } from "@/app/lib/definitions";
import Button from "../ui/button";
import Input from "../ui/input";

export default function UsernameForm({ username }: { username: string }) {
  const initialState: ChangeUsernameFormState = { errors: {}, message: null };
  const [state, action, pending] = useActionState(changeUsername, initialState);

  return (
    <form action={action} className="flex flex-col gap-4 max-w-md">
      <div className="flex flex-col gap-1">
        <label
          htmlFor="username"
          className="text-xs font-semibold uppercase tracking-wide text-muted"
        >
          Nowa nazwa użytkownika
        </label>
        <Input
          type="text"
          id="username"
          name="username"
          defaultValue={state?.username ?? username}
          autoComplete="username"
        />
        <p className="text-sm text-muted">Od 3 do 20 znaków</p>
        {state?.errors?.username && (
          <p role="alert" className="text-sm text-danger">
            {state.errors.username}
          </p>
        )}
      </div>
      {state?.message && (
        <p role="alert" className="text-sm text-muted">
          {state.message}
        </p>
      )}
      <Button type="submit" className="self-start" disabled={pending}>
        {pending ? "Zapisywanie..." : "Zapisz nazwę"}
      </Button>
    </form>
  );
}
