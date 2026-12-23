import Link from "next/link";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import HeroSlider from "@/components/home/HeroSlider";
import AboutUs from "@/components/home/AboutUs";
import Voices from "@/components/home/Voices";
import Ribbon from "@/components/home/Ribbon";
import Label from "@/components/home/Label";
import { Button } from "@/components/ui";
import { img, posts, products, services } from "@/lib/data";

const wrap = "mx-auto max-w-7xl px-5 sm:px-6";
const h2 = "font-display text-3xl font-semibold leading-tight sm:text-5xl";

/* 1. round harvest picks */
function Circles() {
  return (
    <section className={`${wrap} py-12 sm:py-16`}>
      <Reveal className="mb-9 text-center">
        <Label center>Our Categories</Label>
        <h2 className={h2}>Shop by harvest</h2>
      </Reveal>
      <div className="grid grid-cols-2 gap-6 min-[500px]:grid-cols-3 md:grid-cols-5">
        {products.map((p, i) => (
          <Reveal key={p.slug} from="zoom" delay={i * 90} className="last:col-span-2 min-[500px]:last:col-span-1">
            <Link href={`/products/${p.slug}`} className="group block text-center">
              <span className="mx-auto block aspect-square w-full max-w-44 rounded-full border-2 border-dashed border-clay/50 p-2 transition duration-500 group-hover:rotate-6 group-hover:border-clay">
                <img src={img(p.image, 400)} alt="" loading="lazy" className="h-full w-full rounded-full object-cover" />
              </span>
              <span className="mt-3 block font-display text-lg font-semibold group-hover:text-clay">{p.title}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* 3. expanding service panels */
function Panels() {
  return (
    <section className={`${wrap} py-16 sm:py-24`}>
      <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Label>Our Services</Label>
          <h2 className={h2}>What we do</h2>
        </div>
        <Link href="/services" className="font-bold text-clay underline underline-offset-8">All services →</Link>
      </Reveal>
      <Reveal className="flex flex-col gap-3 lg:h-[500px] lg:flex-row">
        {services.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="group relative h-44 overflow-hidden rounded-3xl transition-all duration-700 lg:h-full lg:flex-1 lg:hover:flex-[3] lg:focus-visible:flex-[3]">
            <img src={img(s.image, 900)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-deep/90 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-5 text-white">
              <span className="block font-display text-xl font-semibold">{s.title}</span>
              <span className="mt-1 inline-block text-sm text-marigold">View →</span>
            </span>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}

/* 4. fixed-background number banner */
function NumberBanner() {
  const stats = [[120, "+", "Partner farms"], [3500, "+", "Families"], [850, "", "Acres"]];
  return (
    <section className="relative bg-cover bg-center py-24 text-center text-white sm:py-36 lg:bg-fixed" style={{ backgroundImage: `url(${img("1495107334309-fcf20504a5ab", 1900)})` }}>
      <div className="absolute inset-0 bg-deep/55" />
      <div className={`${wrap} relative`}>
        <Reveal from="zoom">
          <Label center light>Why Choose Us</Label>
          <h2 className="font-display text-4xl font-semibold sm:text-6xl">Grown with patience</h2>
        </Reveal>
        <Reveal delay={150} className="mt-7 flex flex-wrap justify-center gap-3">
          {["Soil tested", "Traceable to farm", "Picked to order"].map((r) => (
            <span key={r} className="rounded-full border border-white/40 bg-white/10 px-5 py-2 text-sm font-bold backdrop-blur">✓ {r}</span>
          ))}
        </Reveal>
        <div className="mt-10 flex flex-wrap justify-center gap-x-14 gap-y-6">
          {stats.map(([n, s, label], i) => (
            <Reveal key={label} delay={i * 150}>
              <p className="font-display text-4xl font-bold text-marigold sm:text-5xl"><Counter to={n} suffix={s} /></p>
              <p className="text-sm font-bold uppercase tracking-widest">{label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5. bento product tiles */
function Bento() {
  const size = ["col-span-2 row-span-2", "col-span-2", "col-span-1", "col-span-1", "col-span-2 md:col-span-4"];
  return (
    <section className={`${wrap} py-16 sm:py-24`}>
      <Reveal className="mb-8 text-center">
        <Label center>Our Products</Label>
        <h2 className={h2}>In season now</h2>
      </Reveal>
      <div className="grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 md:grid-cols-4">
        {products.map((p, i) => (
          <Reveal key={p.slug} from="zoom" delay={i * 90} className={size[i]}>
            <Link href={`/products/${p.slug}`} className="group relative block h-full overflow-hidden rounded-3xl">
              <img src={img(p.image, i === 0 || i === 4 ? 1300 : 700)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute bottom-3 left-3 right-3 w-fit rounded-2xl bg-shell/95 px-4 py-2 transition group-hover:-translate-y-1">
                <span className="block font-display text-base font-semibold leading-tight sm:text-lg">{p.title}</span>
                <span className="text-xs font-bold text-clay">{p.price}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* 6. slanted twin banners */
function TwinBanners() {
  return (
    <section className="overflow-x-clip">
      <Reveal className={`${wrap} mb-8 text-center`}>
        <Label center>Special Offers</Label>
        <h2 className={h2}>Boxes and pantry</h2>
      </Reveal>
      <div className="grid md:grid-cols-2">
      {[["Harvest boxes", "from ₹349 / week", "/boxes", "1610348725531-843dff563e2c", "bg-clay", "left"], ["Farm pantry", "grains, oils & honey", "/products", "1472141521881-95d0e87e2e39", "bg-ink", "right"]].map(([title, sub, href, pic, tone, from]) => (
        <Reveal key={title} from={from}>
          <Link href={href} className={`group relative flex min-h-64 items-center overflow-hidden text-white sm:min-h-80 ${tone}`}>
            <img src={img(pic, 1100)} alt="" loading="lazy" className="absolute inset-y-0 right-0 h-full w-3/5 object-cover transition duration-700 group-hover:scale-110 [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)]" />
            <span className="relative w-1/2 pl-6 sm:pl-10">
              <span className="block font-display text-2xl font-semibold sm:text-4xl">{title}</span>
              <span className="mt-2 block text-sm text-white/85">{sub}</span>
              <span className="mt-5 inline-block rounded-full bg-sand px-5 py-2.5 text-sm font-bold text-ink transition group-hover:bg-marigold">Shop →</span>
            </span>
          </Link>
        </Reveal>
      ))}
      </div>
    </section>
  );
}

/* 7. arched journey timeline */
function Journey() {
  const steps = [["Sow", "1530836369250-ef72a3f5cda8"], ["Grow", "1557234195-bd9f290f0e4d"], ["Harvest", "1593105544559-ecb03bf76f82"], ["Deliver", "1593113598332-cd288d649433"]];
  return (
    <section className="bg-deep py-16 text-sand sm:py-24">
      <div className={wrap}>
        <Reveal className="text-center">
          <Label center light>Our Process</Label>
          <h2 className={h2}>Seed to doorstep</h2>
        </Reveal>
        <div className="relative mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          <span className="absolute inset-x-0 top-1/2 hidden border-t-2 border-dashed border-marigold/50 lg:block" />
          {steps.map(([name, pic], i) => (
            <Reveal key={name} delay={i * 160} className={`relative text-center ${i % 2 ? "lg:mt-16" : "lg:mb-16"}`}>
              <img src={img(pic, 500)} alt={name} loading="lazy" className="mx-auto aspect-[3/4] w-full max-w-60 rounded-full object-cover ring-4 ring-marigold/40" />
              <span className="relative mx-auto -mt-6 grid h-12 w-12 place-items-center rounded-full bg-marigold font-display text-xl font-bold text-deep">{i + 1}</span>
              <p className="mt-2 font-display text-2xl">{name}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 9. two-way photo ribbon */
function Testimonial() {
  return (
    <section className="pt-16 sm:pt-24">
      <Reveal className={`${wrap} mb-8`}>
        <Label>Testimonials</Label>
        <h2 className={h2}>What people say</h2>
      </Reveal>
      <Voices />
    </section>
  );
}

function FarmDays() {
  return (
    <section className="overflow-hidden py-16 sm:py-24">
      <Reveal className={`${wrap} mb-8 flex flex-wrap items-center justify-between gap-4`}>
        <div>
          <Label>Our Gallery</Label>
          <h2 className={h2}>Days on the farm</h2>
        </div>
        <Button href="/gallery" tone="ink">Open gallery</Button>
      </Reveal>
      <Ribbon />
    </section>
  );
}

/* 10. magazine journal */
function Magazine() {
  const [lead, ...rest] = posts;
  return (
    <section className="overflow-x-clip bg-sand py-16 sm:py-24">
      <div className={`${wrap} grid gap-8 lg:grid-cols-2`}>
        <Reveal from="left">
          <Link href={`/blog/${lead.slug}`} className="group relative block h-full min-h-80 overflow-hidden rounded-3xl">
            <img src={img(lead.image, 1100)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep to-transparent p-6 pt-20 text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-marigold">{lead.tag}</span>
              <span className="mt-1 block font-display text-2xl font-semibold sm:text-3xl">{lead.title}</span>
            </span>
          </Link>
        </Reveal>
        <div>
          <Reveal>
            <Label>Our Blog</Label>
            <h2 className={h2}>Field notes</h2>
          </Reveal>
          <div className="mt-6 divide-y divide-ink/15">
            {rest.map((p, i) => (
              <Reveal key={p.slug} from="right" delay={i * 120}>
                <Link href={`/blog/${p.slug}`} className="group flex items-center gap-4 py-4">
                  <img src={img(p.image, 300)} alt="" loading="lazy" className="h-24 w-24 shrink-0 rounded-2xl object-cover sm:h-28 sm:w-40" />
                  <span className="min-w-0 flex-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-clay">{p.date}</span>
                    <span className="mt-1 block font-display text-lg font-semibold group-hover:text-clay sm:text-xl">{p.title}</span>
                  </span>
                  <span className="hidden text-2xl transition group-hover:translate-x-2 sm:block">→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 11. closing full-width banner */
function Closing() {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <img src={img("1523741543316-beb7fc7023d8", 1900)} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full animate-kenburns object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-deep/30 to-deep/85" />
      <div className={`${wrap} flex min-h-[26rem] flex-col items-center justify-end pb-14 text-center sm:min-h-[32rem]`}>
        <Reveal>
          <Label center light>Get In Touch</Label>
          <h2 className="font-display text-4xl font-semibold sm:text-6xl">Taste the difference</h2>
          <div className="mt-7"><Button href="/enquiry">Start an enquiry</Button></div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSlider />
      <Circles />
      <AboutUs />
      <Panels />
      <NumberBanner />
      <Bento />
      <TwinBanners />
      <Journey />
      <Testimonial />
      <FarmDays />
      <Magazine />
      <Closing />
    </>
  );
}
