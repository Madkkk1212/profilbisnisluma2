import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/site";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Layanan Luma dirancang untuk membantu bisnis lebih tertata dari arah sampai eksekusi."
        description="Kami fokus pada area yang paling sering menentukan kualitas pertumbuhan bisnis: clarity, coordination, dan communication."
      />

      <section className="mt-6 pb-10 sm:mt-8 sm:pb-14">
        <Container>
          <div className="grid gap-6">
            {services.map((service) => (
              <article key={service.title} className="panel grid gap-8 p-8 md:grid-cols-[1fr_0.8fr] md:p-10">
                <div>
                  <p className="eyebrow text-xs font-semibold">Service Focus</p>
                  <h2 className="mt-4 text-3xl font-semibold">{service.title}</h2>
                  <p className="mt-4 text-lg leading-8 text-[var(--foreground)]">
                    {service.summary}
                  </p>
                  <p className="mt-4 leading-8 text-[var(--muted)]">{service.details}</p>
                </div>
                <div className="panel-subtle p-6">
                  <p className="text-sm uppercase tracking-[0.18em] text-[var(--brand)]">Outputs</p>
                  <div className="mt-4 space-y-3">
                    {service.outputs.map((output) => (
                      <p key={output} className="rounded-full border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--muted)]">
                        {output}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
            <div className="rounded-[2rem] bg-[var(--brand)] p-8 text-white">
              <h2 className="serif-display text-3xl font-semibold">
                Mulai dari kebutuhan yang paling mendesak, lalu susun tahap berikutnya bersama.
              </h2>
              <p className="mt-4 max-w-2xl leading-8 text-white/80">
                Pendekatan ini membuat layanan Luma tetap fleksibel, tetapi tidak
                kehilangan arah dan prioritas.
              </p>
              <div className="mt-6">
                <ButtonLink href="/contact">Diskusikan kebutuhan Anda</ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
