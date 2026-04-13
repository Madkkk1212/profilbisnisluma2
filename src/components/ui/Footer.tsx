import Link from "next/link";
import { company, navItems } from "@/lib/site";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--line)] bg-[var(--surface)]">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.1fr_0.9fr_0.8fr]">
        <div>
          <p className="serif-display text-3xl font-semibold text-[var(--brand)]">
            {company.name}
          </p>
          <p className="mt-3 max-w-md leading-7 text-[var(--muted)]">
            Partner untuk bisnis yang ingin tumbuh dengan arah yang lebih jelas,
            tampilan yang lebih kuat, dan struktur kerja yang lebih sehat.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
            Navigation
          </p>
          <div className="mt-4 grid gap-3 text-[var(--muted)]">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-[var(--brand)]">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
            Contact
          </p>
          <div className="mt-4 space-y-2 text-[var(--muted)]">
            <p>{company.email}</p>
            <p>{company.phone}</p>
            <p>{company.location}</p>
            <p>{company.hours}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
