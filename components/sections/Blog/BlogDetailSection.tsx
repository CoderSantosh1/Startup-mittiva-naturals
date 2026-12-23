import Reveal from "@/components/ui/Reveal";
import { sized } from "@/components/ui/img";
import type { BlogItem } from "@/type/section";

export default function BlogDetailSection({ blog }: { blog: BlogItem }) {
  return (
    <article className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-ink/80">
      <Reveal from="zoom"><img src={sized(blog.image, 1100)} alt="" className="aspect-video w-full rounded-3xl object-cover" /></Reveal>
      <Reveal><p className="font-display text-2xl text-ink">{blog.excerpt}</p></Reveal>
      {blog.paragraphs.map((t) => <Reveal key={t}><p>{t}</p></Reveal>)}
    </article>
  );
}
