// Explicit types based on data/data.json

export interface LinkItem {
  label: string;
  url: string;
}

export interface MetadataData {
  title: string;
  titleTemplate: string;
  description: string;
  language: string;
}

export interface HeaderData {
  logoText: string;
  logoTagline: string;
  logoUrl: string;
  logoAlt: string;
  navigation: Array<{
    label: string;
    url: string;
    dropdown?: boolean;
    dropdownItems?: LinkItem[];
  }>;
  ctaText: string;
  ctaUrl: string;
  contactPhone: string;
  contactEmail: string;
  topBarText: string;
}

export interface FooterData {
  description: string;
  company: LinkItem[];
  services: LinkItem[];
  contact: { address: string; phone: string; email: string };
  copyright: string;
  ownerName: string;
  ownerUrl: string;
  legalLinks: LinkItem[];
  columnTitles: { company: string; services: string; contact: string };
}

export interface NotFoundData {
  code: string;
  title: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
}

export interface PageBannerData {
  metaTitle: string;
  title: string;
  description?: string;
  backgroundImage: string;
  backgroundImageAlt: string;
  breadcrumbs: Array<{ label: string; url?: string }>;
}

export interface CtaBannerData {
  title: string;
  description: string;
  ctaText?: string;
  ctaUrl?: string;
}

export interface StatsData {
  stats: Array<{ value: string; suffix: string; label: string }>;
}

export interface HomeHeroData {
  slides: Array<{
    tagline: string;
    titleLines: string[];
    titleHighlight: string;
    bgImage: string;
    bgImageAlt: string;
    imagePosition: string;
    imageWidth: string;
  }>;
}

export interface SectionHeadingData {
  tagline: string;
  title: string;
}

export interface FeatureData {
  tagline: string;
  title: string;
  titleHighlight: string;
  description: string;
  experienceYears: string;
  experienceText: string;
  ctaText: string;
  ctaUrl: string;
  images: Array<{ image: string; imageAlt: string }>;
  promises: Array<{ title: string; icon: string }>;
}

export interface ServicesOverviewData extends SectionHeadingData {
  viewAllText: string;
  viewAllUrl: string;
  readMoreText: string;
  detailBasePath: string;
}

export interface WhyChooseUsData extends SectionHeadingData, StatsData {
  backgroundImage: string;
  points: string[];
}

export interface LatestProductsData extends SectionHeadingData {
  detailBasePath: string;
}

export interface SpecialOffersData extends SectionHeadingData {
  buttonText: string;
  offers: Array<{ title: string; desc: string; url: string; image: string }>;
}

export interface HighlightData extends SectionHeadingData {
  steps: Array<{ title: string; image: string }>;
}

export interface TestimonialData {
  testimonials: Array<{
    id: string;
    name: string;
    role: string;
    content: string;
    image: string;
    rating: number;
  }>;
  image: string;
  imageAlt: string;
  ui: { sectionTag: string; sectionTitle: string };
}

export interface GalleryData {
  portfolio: Array<{ id: string; image: string }>;
  ui: {
    subtitle: string;
    title: string;
    homeSubtitle: string;
    homeTitle: string;
    viewAllText: string;
    viewAllUrl: string;
    fullscreenAlt: string;
    openLabel: string;
    previousLabel: string;
    nextLabel: string;
    closeLabel: string;
  };
}

export interface HomeBlogData {
  subtitle: string;
  title: string;
  detailBasePath: string;
}

export interface HomeCtaData extends SectionHeadingData {
  ctaText: string;
  ctaUrl: string;
  backgroundImage: string;
}

export interface ServiceListingData {
  services: Array<{
    id: string;
    title: string;
    desc: string;
    image: string;
    description: string;
    benefits: string[];
  }>;
  ui: { subtitle: string; title: string; detailBasePath: string; readMoreText: string };
}

export interface ServiceDetailSettingsData {
  overviewLabel: string;
  titleSuffix: string;
  enquireText: string;
  enquireUrl: string;
}

export interface ProductCatalogData {
  products: Array<{
    id: string;
    title: string;
    price: string;
    image: string;
    desc: string;
    notes: string[];
  }>;
  ui: {
    subtitle: string;
    title: string;
    relatedSubtitle: string;
    relatedTitle: string;
    detailBasePath: string;
    readMoreText: string;
    descriptionSuffix: string;
    enquireText: string;
    enquireUrl: string;
  };
}

export interface BlogListingData {
  blogs: Array<{
    id: string;
    title: string;
    category: string;
    date: string;
    image: string;
    excerpt: string;
    paragraphs: string[];
  }>;
  ui: {
    subtitle: string;
    title: string;
    relatedSubtitle: string;
    relatedTitle: string;
    crumbLabel: string;
    detailBasePath: string;
    readMoreText: string;
  };
}

export interface TeamData {
  teams: Array<{ id: string; name: string; role: string; image: string }>;
  ui: { subtitle: string; title: string; pageTitle: string };
}

export interface AboutStoryData {
  tagline: string;
  title: string;
  description: string;
  image: string;
  points: string[];
  ctaText?: string;
  ctaUrl?: string;
}

export interface MissionPillarsData {
  subtitle: string;
  title: string;
  features: Array<{ icon: string; title: string; desc: string }>;
}

export interface WorkProcessData {
  steps: Array<{ title: string; desc: string }>;
  headings: Record<"process" | "services" | "serviceDetail", { subtitle: string; title: string }>;
}

export interface PackageData {
  packages: Array<{
    name: string;
    price: number;
    audience: string;
    recommended: boolean;
    features: string[];
  }>;
  ui: {
    currency: string;
    periodSuffix: string;
    subtitle: string;
    title: string;
    chooseText: string;
    chooseUrl: string;
  };
}

export interface FaqData {
  faqs: Array<{ question: string; answer: string }>;
  ui: { subtitle: string; title: string; ctaTitle: string };
}

export interface ContactData {
  tagline: string;
  title: string;
  details: Array<{ icon: string; label: string; value: string }>;
}

export interface EnquiryFormData {
  successTitle: string;
  successMessage: string;
  resetText: string;
  nameLabel: string;
  phoneLabel: string;
  emailLabel: string;
  topicLabel: string;
  topicOptions: Array<{ value: string; label: string }>;
  messageLabel: string;
  submitButtonText: string;
}

export interface LegalVariant {
  terms: Array<{ title: string; desc: string }>;
}

export type NavigationItem = HeaderData["navigation"][number];
export type ServiceItem = ServiceListingData["services"][number];
export type ProductItem = ProductCatalogData["products"][number];
export type BlogItem = BlogListingData["blogs"][number];
export type TestimonialItem = TestimonialData["testimonials"][number];
export type GalleryItem = GalleryData["portfolio"][number];
export type TeamItem = TeamData["teams"][number];
export type PackageItem = PackageData["packages"][number];
export type FaqItem = FaqData["faqs"][number];
export type LegalTerm = LegalVariant["terms"][number];

export interface PageSectionConfig {
  key: string;
  component: string;
}

export interface PageTemplateConfig {
  components: PageSectionConfig[];
}
