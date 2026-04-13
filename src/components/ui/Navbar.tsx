import Link from "next/link";
import { company, navItems } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";
import { Container } from "./Container";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color:rgba(250,246,238,0.86)] backdrop-blur">
      <Container className="flex items-center justify-between gap-4 py-4">
        <div>
          <Link href="/" className="serif-display text-2xl font-semibold text-[var(--brand)]">
            {company.name}
          </Link>
          <p className="text-xs text-[var(--muted)]">{company.tagline}</p>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-[var(--muted)] lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[var(--brand)]">
              {item.label}
            </Link>
          ))}
        </nav>
        <details className="group relative lg:hidden">
          <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-[var(--line)] bg-white/80 text-[var(--brand)]">
            <span className="sr-only">Buka menu navigasi</span>
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 rounded-full bg-current transition group-open:translate-y-2 group-open:rotate-45" />
              <span className="block h-0.5 w-5 rounded-full bg-current transition group-open:opacity-0" />
              <span className="block h-0.5 w-5 rounded-full bg-current transition group-open:-translate-y-2 group-open:-rotate-45" />
            </span>
          </summary>
          <div className="absolute right-0 top-14 w-72 rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-3 shadow-[0_18px_45px_rgba(42,45,37,0.12)]">
            <div className="grid gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-[1rem] px-4 py-3 text-sm text-[var(--muted)] transition hover:bg-white hover:text-[var(--brand)]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-3 border-t border-[var(--line)] pt-3">
              <ButtonLink href="/contact">Konsultasi</ButtonLink>
            </div>
          </div>
        </details>
        <div className="hidden lg:block">
          <ButtonLink href="/contact">Konsultasi</ButtonLink>
        </div>
      </Container>
    </header>
  );
}
