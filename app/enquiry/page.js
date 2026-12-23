import EnquiryForm from "@/components/EnquiryForm";
import Reveal from "@/components/Reveal";
import { PageHero, Section } from "@/components/ui";
export const metadata = { title: "Enquiry" };
export default function Page() {
  return (
    <>
      <PageHero title="Enquiry" text="Tell us what you are looking for." image="1523348837708-15d4a09cfac2" />
      <Section><Reveal from="zoom" className="mx-auto max-w-3xl"><EnquiryForm withTopic /></Reveal></Section>
    </>
  );
}
