import Reveal from "./Reveal";
import Counter from "./Counter";
import { Card, Title } from "./ui";
import { img, services, products, posts, team } from "@/lib/data";

export function Grid({ children, cols = "lg:grid-cols-3" }) {
  return <div className={`mt-12 grid gap-6 sm:grid-cols-2 ${cols}`}>{children}</div>;
}

export const ServiceGrid = ({ limit }) => (
  <Grid>{services.slice(0, limit).map((s, i) => <Card key={s.slug} delay={(i % 3) * 120} href={`/services/${s.slug}`} image={s.image} title={s.title} text={s.short} />)}</Grid>
);
export const ProductGrid = ({ limit }) => (
  <Grid>{products.slice(0, limit).map((p, i) => <Card key={p.slug} delay={(i % 3) * 120} href={`/products/${p.slug}`} image={p.image} title={p.title} text={p.short} meta={p.price} />)}</Grid>
);
export const PostGrid = ({ limit }) => (
  <Grid>{posts.slice(0, limit).map((p, i) => <Card key={p.slug} delay={(i % 3) * 120} href={`/blog/${p.slug}`} image={p.image} title={p.title} text={p.excerpt} meta={`${p.tag} · ${p.date}`} />)}</Grid>
);
export const TeamGrid = () => (
  <Grid cols="lg:grid-cols-4">
    {team.map((m, i) => (
      <Reveal key={m.name} delay={i * 100} className="group text-center">
        <div className="mx-auto aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl bg-sand">
          <img src={img(m.image, 500)} alt={m.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold">{m.name}</h3>
        <p className="text-sm text-clay">{m.role}</p>
      </Reveal>
    ))}
  </Grid>
);

export function Stats() {
  const stats = [[120, "+", "Partner farms"], [3500, "+", "Families served"], [850, "", "Acres under care"], [12, "", "Years in the field"]];
  return (
    <section className="bg-ink text-sand">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-14 text-center lg:grid-cols-4">
        {stats.map(([n, s, label], i) => (
          <Reveal key={label} delay={i * 120}>
            <p className="font-display text-4xl font-semibold text-marigold sm:text-5xl"><Counter to={n} suffix={s} /></p>
            <p className="mt-2 text-sm text-sand/75">{label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Features({ items }) {
  return (
    <Grid>
      {items.map(([icon, title, text], i) => (
        <Reveal key={title} delay={(i % 3) * 120}>
          <div className="group h-full rounded-3xl bg-white p-7 ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sand text-2xl transition group-hover:rotate-12 group-hover:bg-marigold">{icon}</span>
            <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{text}</p>
          </div>
        </Reveal>
      ))}
    </Grid>
  );
}

export function Split({ eyebrow, title, text, image, points = [], flip, children }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal from={flip ? "right" : "left"} className={flip ? "lg:order-2" : ""}>
        <img src={img(image, 1000)} alt="" loading="lazy" className="aspect-[5/4] w-full rounded-t-[8rem] rounded-b-3xl object-cover sm:rounded-t-[14rem]" />
      </Reveal>
      <div>
        <Title center={false} eyebrow={eyebrow} title={title} text={text} />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {points.map((p, i) => (
            <Reveal as="li" key={p} delay={i * 90} className="flex gap-2 rounded-2xl bg-sand p-4 text-sm font-semibold"><span className="text-clay">✓</span>{p}</Reveal>
          ))}
        </ul>
        {children && <Reveal className="mt-8">{children}</Reveal>}
      </div>
    </div>
  );
}

export function Steps() {
  const steps = [["Listen", "We visit, taste, test and ask what you need."], ["Plan", "A season-wise plan for soil, seed and water."], ["Grow", "Natural inputs, regular field checks and records."], ["Deliver", "Picked in the morning, packed the same day."]];
  return (
    <Grid cols="lg:grid-cols-4">
      {steps.map(([t, d], i) => (
        <Reveal key={t} delay={i * 140} className="relative rounded-3xl border-2 border-dashed border-ink/20 p-7">
          <span className="font-display text-5xl font-bold text-clay/80">0{i + 1}</span>
          <h3 className="mt-3 font-display text-2xl font-semibold">{t}</h3>
          <p className="mt-2 text-sm text-ink/70">{d}</p>
        </Reveal>
      ))}
    </Grid>
  );
}
