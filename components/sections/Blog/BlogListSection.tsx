import Card from "@/components/ui/Card";
import Grid from "@/components/ui/Grid";
import Title from "@/components/ui/Title";
import type { BlogListingData } from "@/type/section";

export default function BlogListSection({ data, related }: { data: BlogListingData; related?: boolean }) {
  const { ui } = data;
  return (
    <>
      <Title eyebrow={related ? ui.relatedSubtitle : ui.subtitle} title={related ? ui.relatedTitle : ui.title} />
      <Grid>
        {data.blogs.slice(0, related ? 3 : data.blogs.length).map((p, i) => <Card key={p.id} delay={(i % 3) * 120} href={`${ui.detailBasePath}/${p.id}`} image={p.image} title={p.title} text={p.excerpt} meta={`${p.category} · ${p.date}`} readMoreText={ui.readMoreText} />)}
      </Grid>
    </>
  );
}
