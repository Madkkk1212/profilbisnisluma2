import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { portfolioProjects } from "@/data/site";

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Portfolio Luma disiapkan untuk menunjukkan cara kami menerjemahkan kebutuhan menjadi hasil yang lebih jelas."
        description="Halaman ini bisa berkembang menjadi kumpulan studi kasus, showcase materi bisnis, atau dokumentasi proyek nyata seiring bertambahnya kolaborasi."
        aside={
          <>
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--brand)]">Flexible Format</p>
            <p className="mt-3 leading-7 text-[var(--muted)]">
              Cocok untuk sample project, before-after improvement, maupun case study klien.
            </p>
          </>
        }
      />

      <section className="mt-6 pb-10 sm:mt-8 sm:pb-14">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {portfolioProjects.map((project, index) => (
              <article key={project.title} className="panel p-8">
                <p className="text-sm font-semibold text-[var(--accent)]">Project 0{index + 1}</p>
                <p className="mt-4 text-sm uppercase tracking-[0.18em] text-[var(--brand-soft)]">
                  {project.category}
                </p>
                <h2 className="mt-3 text-2xl font-semibold">{project.title}</h2>
                <p className="mt-4 leading-8 text-[var(--muted)]">{project.description}</p>
              </article>
            ))}
          </div>
          <div className="panel mt-6 p-8 md:p-10">
            <p className="eyebrow text-xs font-semibold">Next Expansion</p>
            <h2 className="serif-display mt-4 text-3xl font-semibold sm:text-4xl">
              Saat project nyata bertambah, halaman ini siap berkembang jadi pusat bukti kerja Luma.
            </h2>
            <p className="mt-5 max-w-3xl leading-8 text-[var(--muted)]">
              Nantinya kita bisa menambahkan logo klien, galeri hasil, tantangan proyek,
              pendekatan yang dipakai, serta impact utama agar portfolio terasa jauh lebih kredibel.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
