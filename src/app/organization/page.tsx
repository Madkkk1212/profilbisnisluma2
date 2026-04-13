import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { organization } from "@/data/site";

export default function OrganizationPage() {
  const [founder, ...team] = organization;

  return (
    <>
      <PageHero
        eyebrow="Organization"
        title="Struktur organisasi Luma dirancang untuk menjaga keputusan tetap cepat dan eksekusi tetap rapi."
        description="Halaman ini menunjukkan bahwa Luma tidak hanya memikirkan tampilan luar, tetapi juga bagaimana peran, koordinasi, dan tanggung jawab disusun secara internal."
      />

      <section className="mt-6 pb-10 sm:mt-8 sm:pb-14">
        <Container>
          <div className="panel p-8 md:p-10">
            <p className="eyebrow text-xs font-semibold">Leadership</p>
            <div className="mt-8 flex justify-center">
              <article className="panel-subtle max-w-md p-6 text-center">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  width={320}
                  height={320}
                  className="mx-auto h-28 w-28 rounded-full object-cover"
                />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-soft)]">
                  Founder
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-[var(--brand)]">{founder.name}</h2>
                <p className="mt-1 text-sm text-[var(--foreground)]">{founder.role}</p>
                <p className="mt-4 leading-7 text-[var(--muted)]">{founder.description}</p>
              </article>
            </div>

            <div className="mx-auto mt-6 h-8 w-px bg-[var(--brand-soft)]/50" />
            <div className="mx-auto hidden h-px w-[82%] bg-[var(--brand-soft)]/50 md:block" />

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {team.map((member) => (
                <article key={member.role} className="panel-subtle p-6 text-center">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={240}
                    height={240}
                    className="mx-auto h-24 w-24 rounded-full object-cover"
                  />
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-soft)]">
                    Division
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[var(--brand)]">{member.name}</h3>
                  <p className="mt-1 text-sm text-[var(--foreground)]">{member.role}</p>
                  <p className="mt-4 leading-7 text-[var(--muted)]">{member.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="panel mt-6 grid gap-6 p-8 md:grid-cols-2 md:p-10">
            <div>
              <p className="eyebrow text-xs font-semibold">Coordination Flow</p>
              <h2 className="serif-display mt-4 text-3xl font-semibold">
                Founder memimpin arah utama, lalu setiap lead menggerakkan fungsi yang spesifik.
              </h2>
            </div>
            <div className="space-y-4 leading-8 text-[var(--muted)]">
              <p>
                Head of Operations menjaga ritme internal agar keputusan bisa
                diterjemahkan menjadi pekerjaan yang nyata dan terkoordinasi.
              </p>
              <p>
                Lead Brand, Business Development, Creative, serta Finance saling
                terhubung untuk menjaga kualitas komunikasi eksternal dan
                ketertiban eksekusi internal.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
