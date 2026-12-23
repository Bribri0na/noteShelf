import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-page">
      <Link href="/" className="logo">
        Learning Notes
      </Link>
      <div className="auth-card">{children}</div>
    </div>
  );
}
