import Card from "@/components/ui/Card";
import Grid from "@/components/ui/Grid";
import Title from "@/components/ui/Title";
import type { ProductCatalogData } from "@/type/section";

export default function ProductGridSection({ data, related }: { data: ProductCatalogData; related?: boolean }) {
  const { ui } = data;
  return (
    <>
      <Title eyebrow={related ? ui.relatedSubtitle : ui.subtitle} title={related ? ui.relatedTitle : ui.title} />
      <Grid>
        {data.products.map((p, i) => <Card key={p.id} delay={(i % 3) * 120} href={`${ui.detailBasePath}/${p.id}`} image={p.image} title={p.title} text={p.desc} meta={p.price} readMoreText={ui.readMoreText} />)}
      </Grid>
    </>
  );
}
