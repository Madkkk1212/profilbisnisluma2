import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { values } from "@/data/site";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Luma"
        title="Luma dibangun untuk membantu bisnis tumbuh dengan fondasi yang lebih tertata."
        description="Kami percaya kualitas bisnis tidak hanya terlihat dari visual atau presentasinya, tetapi juga dari bagaimana arah, komunikasi, dan sistem kerjanya saling mendukung."
        aside={
          <>
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--brand)]">Perspective</p>
            <p className="mt-3 leading-7 text-[var(--muted)]">
              Kami bekerja di persimpangan antara business clarity, brand presence,
              dan operational discipline.
            </p>
          </>
        }
      />

      <section className="mt-6 sm:mt-8">
        <Container>
          <div className="panel grid gap-8 p-8 md:grid-cols-[0.95fr_1.05fr] md:p-10">
            <div>
              <p className="eyebrow text-xs font-semibold">Our Story</p>
              <h2 className="serif-display mt-4 text-3xl font-semibold sm:text-4xl">
                Profil bisnis yang lebih matang lahir dari kerja yang sama matangnya.
              </h2>
            </div>
            <div className="space-y-5 leading-8 text-[var(--muted)]">
              <p>
                Luma hadir untuk bisnis yang sudah punya potensi, tetapi ingin
                tampil lebih rapi, lebih percaya diri, dan lebih terarah ketika
                berhadapan dengan peluang baru.
              </p>
              <p>
                Kami melihat banyak bisnis memiliki layanan yang baik, namun belum
                ditopang oleh struktur komunikasi, presentasi, dan ritme kerja yang
                setara dengan kualitasnya. Di situlah Luma bekerja.
              </p>
              <p>
                Pendekatan kami menggabungkan perspektif strategis dan pendekatan
                operasional agar perubahan yang dibuat tidak berhenti di konsep.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="mt-6 sm:mt-8">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="panel p-8 md:p-10">
              <p className="eyebrow text-xs font-semibold">Vision</p>
              <h2 className="serif-display mt-4 text-3xl font-semibold">Membantu bisnis naik kelas dengan cara yang jelas dan berkelanjutan.</h2>
              <p className="mt-5 leading-8 text-[var(--muted)]">
                Visi kami adalah menjadi partner yang membantu perusahaan menata
                arah, memperkuat citra, dan merapikan sistem kerjanya secara
                seimbang.
              </p>
            </div>
            <div className="panel p-8 md:p-10">
              <p className="eyebrow text-xs font-semibold">Mission</p>
              <div className="mt-4 space-y-4 leading-8 text-[var(--muted)]">
                <p>Menerjemahkan kebutuhan bisnis menjadi langkah strategis yang terukur.</p>
                <p>Membangun komunikasi brand yang lebih profesional dan konsisten.</p>
                <p>Merapikan ritme kerja internal agar kualitas eksekusi lebih stabil.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="mt-6 pb-10 sm:mt-8 sm:pb-14">
        <Container>
          <div className="panel p-8 md:p-10">
            <p className="eyebrow text-xs font-semibold">Values</p>
            <h2 className="serif-display mt-4 text-3xl font-semibold sm:text-4xl">
              Nilai yang menjaga kualitas cara kami bekerja.
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {values.map((value) => (
                <div key={value} className="panel-subtle p-5 leading-7 text-[var(--muted)]">
                  {value}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
