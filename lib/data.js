export const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const brand = {
  name: "Mittiva",
  tagline: "Rooted in good soil",
  email: "hello@mittiva.example",
  phone: "+91 00000 00000",
  address: "Plot 12, Green Valley Road, Nashik, Maharashtra",
};

export const services = [
  {
    slug: "organic-farming",
    title: "Organic Farming",
    short: "Chemical-free cultivation planned around your land and seasons.",
    image: "1500937386664-56d1dfef3854",
    intro: "We help growers move away from synthetic inputs without losing sight of the harvest. The plan starts with your soil, water and market.",
    points: ["Field-by-field transition plan", "Natural pest and weed control", "Compost and bio-input recipes", "Record keeping for certification"],
  },
  {
    slug: "soil-health",
    title: "Soil Health Care",
    short: "Testing, composting and cover crops that bring soil back to life.",
    image: "1416879595882-3373a0480b5b",
    intro: "Living soil holds more water and feeds crops steadily. We test it, read it with you and build it back season by season.",
    points: ["Soil sampling and reports", "Vermicompost set-up", "Green manure and mulching", "Yearly progress review"],
  },
  {
    slug: "crop-consultation",
    title: "Crop Consultation",
    short: "On-field advice on rotation, intercropping and timing.",
    image: "1625246333195-78d9c38ad449",
    intro: "Our field team walks your farm and turns what they see into a simple calendar you can follow.",
    points: ["Crop rotation calendar", "Intercropping design", "Seed selection guidance", "Phone support in season"],
  },
  {
    slug: "smart-irrigation",
    title: "Smart Irrigation",
    short: "Drip and sprinkler layouts that save water and labour.",
    image: "1464226184884-fa280b87c399",
    intro: "Water where the roots are, when they need it. We design layouts around your source, slope and crops.",
    points: ["Water source assessment", "Drip layout design", "Scheduling by crop stage", "Maintenance training"],
  },
  {
    slug: "farm-to-home",
    title: "Farm-to-Home Delivery",
    short: "Weekly harvest boxes packed the same morning they are picked.",
    image: "1488459716781-31db52582fe9",
    intro: "Seasonal produce from partner farms to your door, with the farm name on every box.",
    points: ["Weekly or fortnightly boxes", "Pause or skip any week", "Returnable crates", "Traceable to the farm"],
  },
];

export const products = [
  { slug: "seasonal-vegetables", title: "Seasonal Vegetables", price: "from ₹349 / box", image: "1540420773420-3366772f4999", short: "Leafy greens, roots and gourds, picked to order.", notes: ["Harvested the same day", "No ripening agents", "Changes with the season"] },
  { slug: "orchard-fruits", title: "Orchard Fruits", price: "from ₹449 / box", image: "1610832958506-aa56368176cf", short: "Tree-ripened fruit from small orchards.", notes: ["Ripened on the tree", "No wax coating", "Grower named on box"] },
  { slug: "grains-and-pulses", title: "Grains & Pulses", price: "from ₹189 / kg", image: "1586201375761-83865001e31c", short: "Unpolished rice, millets and dals.", notes: ["Stone cleaned", "Unpolished", "Packed in small lots"] },
  { slug: "cold-pressed-oils", title: "Cold-Pressed Oils", price: "from ₹299 / bottle", image: "1474979266404-7eaacbcd87c5", short: "Wood-pressed groundnut, mustard and sesame.", notes: ["Wood pressed", "Unrefined", "Glass bottles"] },
  { slug: "forest-honey", title: "Forest Honey", price: "from ₹399 / jar", image: "1558642452-9d2a7deb7f62", short: "Raw honey gathered by local beekeepers.", notes: ["Never heated", "Single region", "Naturally crystallises"] },
];

export const posts = [
  {
    slug: "living-soil", title: "Why living soil grows better food", tag: "Soil", date: "12 Nov 2026", image: "1592982537447-7440770cbfc9",
    excerpt: "Microbes, fungi and earthworms do quiet work that no bag of fertiliser can copy.",
    body: ["A handful of healthy soil holds a whole community. Fungi carry water and nutrients to roots, bacteria release them, and earthworms keep the ground open.", "Compost, mulch and cover crops feed this community. Deep, repeated tilling and bare ground set it back.", "Start small: keep one plot covered all year and compare how it holds water after the first rains."],
  },
  {
    slug: "drip-irrigation-basics", title: "Drip irrigation basics for small farms", tag: "Water", date: "28 Oct 2026", image: "1574943320219-553eb213f72d",
    excerpt: "A simple layout can cut water use sharply and keep weeds down between rows.",
    body: ["Drip lines deliver water slowly at the root zone, so less is lost to sun and run-off.", "Before buying anything, measure your source: how many litres per hour it gives in the driest month.", "Filter the water, flush the lines monthly and check emitters by hand."],
  },
  {
    slug: "millets-comeback", title: "The quiet comeback of millets", tag: "Food", date: "09 Oct 2026", image: "1500382017468-9049fed747ef",
    excerpt: "Hardy, quick and full of character, millets suit both dry fields and modern kitchens.",
    body: ["Millets need less water than paddy and finish their season quickly.", "In the kitchen, begin with foxtail or little millet in place of rice for one meal a week.", "Soaking for a few hours gives a softer, fluffier result."],
  },
  {
    slug: "crop-rotation", title: "Crop rotation made simple", tag: "Farming", date: "21 Sep 2026", image: "1523348837708-15d4a09cfac2",
    excerpt: "Follow heavy feeders with legumes and let the field do part of the work.",
    body: ["Growing the same crop repeatedly invites the same pests and drains the same nutrients.", "Group crops into leaf, fruit, root and legume, then move each group along every season.", "Write it down. A one-page field map is enough to stay on track."],
  },
];

export const testimonials = [
  { name: "Ananya Deshpande", role: "Home chef", image: "1494790108377-be9c29b29330", quote: "The greens arrive crisp and actually taste of something. I plan my week around the box." },
  { name: "Ramesh Patil", role: "Partner farmer", image: "1507003211169-0a1dd7228f2d", quote: "The soil plan was simple to follow. My field now holds water much longer after rain." },
  { name: "Meera Nair", role: "Cafe owner", image: "1438761681033-6461ffad8d80", quote: "Knowing the farm behind each crate makes it easy to tell our guests what they are eating." },
  { name: "Arjun Mehta", role: "Subscriber", image: "1500648767791-00dcc994a43e", quote: "My children ask for the fruit box now. That says more than any label." },
];

export const team = [
  { name: "Kavita Rao", role: "Founder & Grower", image: "1544005313-94ddf0286df2" },
  { name: "Sanjay Kulkarni", role: "Soil Scientist", image: "1472099645785-5658abf4ff4e" },
  { name: "Priya Sharma", role: "Farmer Relations", image: "1573496359142-b8d87734a5a2" },
  { name: "Imran Shaikh", role: "Harvest & Logistics", image: "1506794778202-cad84cf45f1d" },
];

export const gallery = [
  "1500937386664-56d1dfef3854", "1542838132-92c53300491e", "1464226184884-fa280b87c399",
  "1610832958506-aa56368176cf", "1523348837708-15d4a09cfac2", "1488459716781-31db52582fe9",
  "1466692476868-aef1dfb1e735", "1540420773420-3366772f4999", "1592982537447-7440770cbfc9",
  "1500382017468-9049fed747ef", "1416879595882-3373a0480b5b", "1586201375761-83865001e31c",
];

export const faqs = [
  { q: "Are all products certified organic?", a: "This is demo content. Replace it with your real certification details, certificate numbers and the certifying body before going live." },
  { q: "Which areas do you deliver to?", a: "Add your delivery cities and pin codes here. Delivery days can differ by area." },
  { q: "Can I skip a week?", a: "Yes. Boxes can be paused or skipped before the weekly cut-off." },
  { q: "Do you work with new organic farmers?", a: "Yes. The transition plan is built for growers in their first seasons." },
  { q: "How should I store the produce?", a: "Keep leafy greens wrapped in a damp cloth in the fridge, and roots somewhere cool and dark." },
];

const sub = (base, list) => list.map((x) => ({ label: x.title, href: `${base}/${x.slug}` }));
const link = (label, href) => ({ label, href });

export const nav = [
  link("Home", "/"),
  { label: "About", href: "/about", children: [link("About Us", "/about"), link("Our Process", "/process"), link("Sustainability", "/sustainability"), link("Our Team", "/team")] },
  { label: "Services", href: "/services", children: [link("All Services", "/services"), ...sub("/services", services)] },
  { label: "Products", href: "/products", children: [link("All Products", "/products"), ...sub("/products", products), link("Harvest Boxes", "/boxes")] },
  { label: "Journal", href: "/blog", children: [link("All Articles", "/blog"), ...sub("/blog", posts)] },
  { label: "Gallery", href: "/gallery", children: [link("Photo Gallery", "/gallery"), link("Testimonials", "/testimonials")] },
  { label: "Contact", href: "/contact", children: [link("Contact Us", "/contact"), link("Enquiry", "/enquiry"), link("FAQ", "/faq"), link("Privacy Policy", "/privacy"), link("Terms of Use", "/terms")] },
];
