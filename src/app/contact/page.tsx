import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/ui/ContactForm";
import { company } from "@/lib/site";
import { faqs } from "@/data/site";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Mari mulai percakapan yang bisa mengubah kebutuhan bisnis menjadi langkah yang lebih jelas."
        description="Gunakan halaman ini sebagai titik masuk utama untuk konsultasi, peluang kolaborasi, atau diskusi awal tentang kebutuhan yang sedang paling mendesak."
      />

      <section className="mt-6 pb-10 sm:mt-8 sm:pb-14">
        <Container>
          <div className="grid gap-6 md:grid-cols-[0.95fr_1.05fr]">
            <div className="panel p-8 md:p-10">
              <p className="eyebrow text-xs font-semibold">Reach Us</p>
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-[var(--brand-soft)]">Email</p>
                  <p className="mt-2 text-2xl font-semibold">{company.email}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-[var(--brand-soft)]">Phone</p>
                  <p className="mt-2 text-2xl font-semibold">{company.phone}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-[var(--brand-soft)]">Location</p>
                  <p className="mt-2 leading-7 text-[var(--muted)]">
                    {company.location}
                    <br />
                    {company.hours}
                  </p>
                </div>
              </div>
            </div>

            <div className="panel p-8 md:p-10">
              <p className="eyebrow text-xs font-semibold">Inquiry Form</p>
              <ContactForm whatsappNumber={company.whatsapp} />
            </div>
          </div>

          <div className="panel mt-6 p-8 md:p-10">
            <p className="eyebrow text-xs font-semibold">FAQ</p>
            <h2 className="serif-display mt-4 text-3xl font-semibold sm:text-4xl">
              Beberapa pertanyaan yang biasanya muncul sebelum memulai.
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {faqs.map((item) => (
                <article key={item.question} className="panel-subtle p-5">
                  <h3 className="text-lg font-semibold">{item.question}</h3>
                  <p className="mt-3 leading-7 text-[var(--muted)]">{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
