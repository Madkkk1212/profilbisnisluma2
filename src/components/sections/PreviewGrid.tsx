import Link from "next/link";
import { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type PreviewItem = {
  title: string;
  description: string;
};

type PreviewGridProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: PreviewItem[];
  href: string;
  cta: string;
  accent?: ReactNode;
};

export function PreviewGrid({
  eyebrow,
  title,
  description,
  items,
  href,
  cta,
  accent,
}: PreviewGridProps) {
  return (
    <section className="mt-6 sm:mt-8">
      <Container>
        <div className="panel p-8 md:p-10">
          <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow text-xs font-semibold">{eyebrow}</p>
              <h2 className="serif-display mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">
                {title}
              </h2>
              <p className="mt-4 max-w-xl leading-8 text-[var(--muted)]">{description}</p>
              <Link href={href} className="mt-6 inline-flex text-sm font-semibold text-[var(--brand)]">
                {cta}
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {items.map((item) => (
                <article key={item.title} className="panel-subtle p-5">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[var(--muted)]">{item.description}</p>
                </article>
              ))}
              {accent ? <div className="md:col-span-2">{accent}</div> : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
