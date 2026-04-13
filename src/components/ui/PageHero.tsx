import { ReactNode } from "react";
import { Container } from "./Container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
};

export function PageHero({ eyebrow, title, description, aside }: PageHeroProps) {
  return (
    <section className="pt-10 sm:pt-14">
      <Container>
        <div className="panel grid gap-8 p-8 md:grid-cols-[1.2fr_0.8fr] md:p-12">
          <div>
            <p className="eyebrow text-xs font-semibold">{eyebrow}</p>
            <h1 className="serif-display mt-4 max-w-4xl text-4xl leading-tight font-semibold sm:text-5xl md:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-8 text-[var(--muted)] md:text-lg">
              {description}
            </p>
          </div>
          {aside ? <div className="panel-subtle self-end p-6">{aside}</div> : null}
        </div>
      </Container>
    </section>
  );
}
