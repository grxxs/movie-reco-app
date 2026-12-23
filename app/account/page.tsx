import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "../lib/database/get-current-user";
import UsernameForm from "../components/account/username-form";
import PasswordForm from "../components/account/password-form";
import DeleteAccountForm from "../components/account/delete-account-form";
import AccountSection from "../components/account/account-section";

export const metadata: Metadata = {
  title: "Ustawienia konta",
};

export default async function Account() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-5 sm:px-8 pt-9 pb-14">
      <div className="pb-7 border-b border-line/30">
        <p className="text-muted">Ustawienia konta</p>
        <h1 className="text-3xl sm:text-4xl font-bold wrap-anywhere">
          {user.username}
        </h1>
      </div>
      <AccountSection
        title="Zmiana nazwy użytkownika"
        description="Nazwa jest widoczna w nagłówku i na Twojej liście"
      >
        <UsernameForm username={user.username} />
      </AccountSection>
      <AccountSection
        title="Zmiana hasła"
        description="Użyj silnego hasła, którego nie używasz w innych serwisach"
      >
        <PasswordForm />
      </AccountSection>
      <AccountSection
        title="Usuwanie konta"
        description="Usunięcie konta jest nieodwracalne. Razem z kontem znikną Twoja lista i oceny"
        danger
      >
        <DeleteAccountForm />
      </AccountSection>
    </div>
  );
}
