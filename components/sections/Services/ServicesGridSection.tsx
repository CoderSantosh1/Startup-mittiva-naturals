import Card from "@/components/ui/Card";
import Grid from "@/components/ui/Grid";
import Title from "@/components/ui/Title";
import type { ServiceListingData } from "@/type/section";

export default function ServicesGridSection({ data }: { data: ServiceListingData }) {
  const { ui } = data;
  return (
    <>
      <Title eyebrow={ui.subtitle} title={ui.title} />
      <Grid>
        {data.services.map((s, i) => <Card key={s.id} delay={(i % 3) * 120} href={`${ui.detailBasePath}/${s.id}`} image={s.image} title={s.title} text={s.desc} readMoreText={ui.readMoreText} />)}
      </Grid>
    </>
  );
}
