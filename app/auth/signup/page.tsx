import Link from "next/link";
import SignUpForm from "@/components/SignUpForm";

export default function SignupPage() {
  return (
    <>
      <h1>Sign up</h1>
      <SignUpForm />
      <p className="form-footer">
        Already have an account? <Link href="/auth/login">Log in</Link>
      </p>
    </>
  );
}
