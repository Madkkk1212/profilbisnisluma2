import Image from "next/image";
import { stats } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function HomeHero() {
  return (
    <section className="pt-10 sm:pt-14">
      <Container>
        <div className="panel grid gap-8 overflow-hidden p-6 md:grid-cols-[1.05fr_0.95fr] md:p-10">
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="eyebrow text-xs font-semibold">Luma V2</p>
              <h1 className="serif-display mt-4 max-w-4xl text-4xl leading-tight font-semibold text-balance sm:text-5xl md:text-7xl">
                Membangun bisnis yang terlihat lebih siap, bekerja lebih rapi,
                dan bergerak dengan arah yang lebih jelas.
              </h1>
              <p className="mt-6 max-w-2xl text-[15px] leading-8 text-[var(--muted)] md:text-lg">
                Luma membantu perusahaan merapikan strategi, sistem kerja, dan
                komunikasi brand agar pertumbuhan terasa lebih terarah dan lebih
                meyakinkan di mata pasar.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Mulai Diskusi</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Lihat Layanan
              </ButtonLink>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="panel-subtle p-4">
                  <p className="text-3xl font-semibold text-[var(--brand)]">{item.value}</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-[2rem] border border-[var(--line)]">
              <Image
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80"
                alt="Tim profesional berdiskusi di ruang kerja modern"
                width={1400}
                height={1000}
                className="h-full min-h-[280px] w-full object-cover"
                priority
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-[var(--brand)] p-5 text-white">
                <p className="text-sm uppercase tracking-[0.18em] text-white/70">Positioning</p>
                <p className="mt-3 text-lg leading-8">
                  Strategic partner untuk brand, operations, dan business clarity.
                </p>
              </div>
              <div className="panel-subtle p-5">
                <p className="text-sm uppercase tracking-[0.18em] text-[var(--brand)]">Outcome</p>
                <p className="mt-3 text-lg leading-8 text-[var(--foreground)]">
                  Bisnis tampil lebih kuat sekaligus lebih mudah dijalankan dari dalam.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
