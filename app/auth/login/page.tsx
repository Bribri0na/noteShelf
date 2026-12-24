import Link from "next/link";
import LogInForm from "@/components/LogInForm";

export default function LoginPage() {
  return (
    <>
      <h1>Log in</h1>
      <LogInForm />
      <p className="form-footer">
        No account yet? <Link href="/auth/signup">Sign up</Link>
      </p>
    </>
  );
}
