import { HomeHero } from "@/components/sections/HomeHero";
import { PreviewGrid } from "@/components/sections/PreviewGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import {
  differentiators,
  organization,
  portfolioProjects,
  processSteps,
  services,
  testimonials,
} from "@/data/site";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <PreviewGrid
        eyebrow="Core Services"
        title="Layanan yang merapikan arah bisnis sekaligus cara tim bekerja."
        description="Luma menggabungkan strategi, operasional, dan komunikasi brand agar bisnis tidak hanya terlihat meyakinkan, tetapi juga lebih mudah dijalankan dari dalam."
        items={services.map((service) => ({
          title: service.title,
          description: service.summary,
        }))}
        href="/services"
        cta="Pelajari layanan lengkap"
      />

      <PreviewGrid
        eyebrow="Why Luma"
        title="Kami membantu bisnis bergerak dengan struktur yang lebih sehat."
        description="Pendekatan kami dirancang untuk bisnis yang ingin naik kelas tanpa kehilangan kejelasan saat mengeksekusi detail hariannya."
        items={differentiators}
        href="/about"
        cta="Lihat cara kami bekerja"
        accent={
          <div className="rounded-[1.75rem] bg-[var(--brand)] p-6 text-white">
            <p className="text-sm uppercase tracking-[0.18em] text-white/70">Focus</p>
            <p className="mt-3 max-w-2xl text-lg leading-8">
              Kami memadukan business clarity, coordination rhythm, dan brand presence
              dalam satu sistem kerja yang saling terhubung.
            </p>
          </div>
        }
      />

      <section className="mt-6 sm:mt-8">
        <Container>
          <div className="panel p-8 md:p-10">
            <div className="max-w-3xl">
              <p className="eyebrow text-xs font-semibold">Process</p>
              <h2 className="serif-display mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">
                Cara kerja yang sederhana, jelas, dan nyaman diikuti klien.
              </h2>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-4">
              {processSteps.map((item) => (
                <article key={item.step} className="panel-subtle p-5">
                  <p className="text-sm font-semibold text-[var(--accent)]">{item.step}</p>
                  <h3 className="mt-4 text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[var(--muted)]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <PreviewGrid
        eyebrow="Portfolio Snapshot"
        title="Contoh area kerja yang dapat berkembang menjadi studi kasus nyata."
        description="Bagian ini menyiapkan panggung untuk portfolio yang lebih kredibel, baik berupa studi kasus riil, simulasi proyek, maupun showcase material bisnis."
        items={portfolioProjects}
        href="/portfolio"
        cta="Buka halaman portfolio"
      />

      <PreviewGrid
        eyebrow="Organization"
        title="Struktur organisasi yang menunjukkan Luma bekerja dengan sistem."
        description="Kami menempatkan peran dan alur koordinasi sebagai fondasi kualitas layanan, sehingga klien tidak hanya melihat brand, tetapi juga cara perusahaan bergerak."
        items={organization.slice(0, 4).map((member) => ({
          title: member.role,
          description: member.description,
        }))}
        href="/organization"
        cta="Lihat struktur organisasi"
      />

      <section className="mt-6 sm:mt-8">
        <Container>
          <div className="panel grid gap-8 p-8 md:grid-cols-[1fr_0.9fr] md:p-10">
            <div>
              <p className="eyebrow text-xs font-semibold">Client Notes</p>
              <h2 className="serif-display mt-4 text-3xl font-semibold sm:text-4xl">
                Kepercayaan dibangun dari cara kami berpikir dan bekerja.
              </h2>
            </div>
            <div className="grid gap-4">
              {testimonials.map((item) => (
                <article key={item.name} className="panel-subtle p-5">
                  <p className="leading-7 text-[var(--muted)]">&ldquo;{item.quote}&rdquo;</p>
                  <p className="mt-4 font-semibold text-[var(--brand)]">{item.name}</p>
                  <p className="text-sm text-[var(--muted)]">{item.role}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="mt-6 pb-10 sm:mt-8 sm:pb-14">
        <Container>
          <div className="rounded-[2rem] bg-[var(--brand)] p-8 text-white md:p-10">
            <p className="eyebrow text-xs font-semibold text-white/70">Next Step</p>
            <h2 className="serif-display mt-4 max-w-3xl text-3xl font-semibold sm:text-4xl md:text-5xl">
              Jika bisnis Anda siap terlihat lebih matang, kami siap memulai dari kebutuhan yang paling penting.
            </h2>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Hubungi Luma</ButtonLink>
              <ButtonLink href="/portfolio" variant="secondary">
                Lihat contoh pekerjaan
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
