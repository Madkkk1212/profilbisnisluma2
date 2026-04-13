import Link from "next/link";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: ButtonLinkProps) {
  const className =
    variant === "primary"
      ? "bg-[var(--brand)] text-white hover:bg-[var(--brand-strong)]"
      : "border border-[var(--line)] bg-white/70 text-[var(--foreground)] hover:bg-white";

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${className}`}
    >
      {children}
    </Link>
  );
}
