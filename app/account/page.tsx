import { redirect } from "next/navigation";
import { FaCircleUser } from "react-icons/fa6";
import { getCurrentUser } from "../lib/database/get-current-user";
import UsernameForm from "../components/account/username-form";
import PasswordForm from "../components/account/password-form";
import DeleteAccountForm from "../components/account/delete-account-form";

export default async function Account() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col items-center my-8 px-4">
      <div className="flex flex-col gap-3 w-full max-w-3xl">
        <div className="flex flex-row items-center gap-2 py-6 px-4 rounded bg-card">
          <FaCircleUser className="text-4xl" />
          <div className="flex flex-col">
            <p className="font-bold text-lg">{user.username}</p>
            <p className="text-sm text-muted">Ustawienia konta</p>
          </div>
        </div>
        <div className="py-6 px-4 rounded bg-card">
          <UsernameForm username={user.username} />
        </div>
        <div className="py-6 px-4 rounded bg-card">
          <PasswordForm />
        </div>
        <div className="py-6 px-4 rounded bg-card">
          <DeleteAccountForm />
        </div>
      </div>
    </div>
  );
}
