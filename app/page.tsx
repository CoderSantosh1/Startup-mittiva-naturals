import data from "@/data/data.json";
import CategoriesSection from "@/components/sections/Home/CategoriesSection";
import HomeCtaSection from "@/components/sections/Home/HomeCtaSection";
import HomeGallerySection from "@/components/sections/Home/HomeGallerySection";
import HomeHero from "@/components/sections/Home/HomeHero";
import HowItWorksSection from "@/components/sections/Home/HowItWorksSection";
import LatestBlogsSection from "@/components/sections/Home/LatestBlogsSection";
import LatestProductsSection from "@/components/sections/Home/LatestProductsSection";
import OurServicesSection from "@/components/sections/Home/OurServicesSection";
import SpecialOffersSection from "@/components/sections/Home/SpecialOffersSection";
import TestimonialsSection from "@/components/sections/Home/TestimonialsSection";
import WeAreSection from "@/components/sections/Home/WeAreSection";
import WhyChooseUsSection from "@/components/sections/Home/WhyChooseUsSection";

const sections = data.categories.Organicfarm.sections;

export default function Home() {
  const services = sections.ServiceListing.variants.OrganicFarmServiceListing1;
  const catalog = sections.ProductCatalog.variants.OrganicFarmProductCatalog1;
  const blogs = sections.BlogListing.variants.OrganicFarmBlogListing1;

  return (
    <>
      <HomeHero data={sections.Banner.variants.OrganicFarmBanner1} />
      <CategoriesSection data={sections.Categories.variants.OrganicFarmCategories1} catalog={catalog} />
      <WeAreSection data={sections.Features.variants.OrganicFarmFeatures1} />
      <OurServicesSection data={sections.ServicesOverview.variants.OrganicFarmServicesOverview1} listing={services} />
      <WhyChooseUsSection data={sections.WhyChooseUs.variants.OrganicFarmWhyChooseUs1} />
      <LatestProductsSection data={sections.LatestProducts.variants.OrganicFarmLatestProducts1} catalog={catalog} />
      <SpecialOffersSection data={sections.SpecialOffers.variants.OrganicFarmSpecialOffers1} />
      <HowItWorksSection data={sections.Highlight.variants.OrganicFarmHighlight1} />
      <TestimonialsSection data={sections.Testimonial.variants.OrganicFarmTestimonial1} />
      <HomeGallerySection data={sections.GalleryCollection.variants.OrganicFarmGalleryCollection1} />
      <LatestBlogsSection data={sections.Blog.variants.OrganicFarmBlog1} listing={blogs} />
      <HomeCtaSection data={sections.CompanyStatistics.variants.OrganicFarmHomeCta1} />
    </>
  );
}
