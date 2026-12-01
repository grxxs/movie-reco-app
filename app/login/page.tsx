import LoginForm from "../components/auth/login-form";

export default async function Login(props: {
  searchParams?: Promise<{ next?: string }>;
}) {
  const resolvedSearchParams = await props.searchParams;
  const next =
    typeof resolvedSearchParams?.next === "string"
      ? resolvedSearchParams.next
      : "";
  return <LoginForm next={next} />;
}
