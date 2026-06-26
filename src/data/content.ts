export type CopySource = "pdf-derived" | "fallback-mock";

export type ReviewItem = {
  section: string;
  source: CopySource;
  reason: string;
};

export const copyReviewQueue: ReviewItem[] = [
  {
    section: "About page leadership cards",
    source: "fallback-mock",
    reason:
      "The Website Content PDF was not machine-readable in this environment, and no leadership bios were found in extracted text.",
  },
  {
    section: "Products page featured butter spotlight",
    source: "fallback-mock",
    reason:
      "The source copy lists product categories but does not include campaign-style feature copy for a single hero product.",
  },
  {
    section: "Contact page phone and email placeholders",
    source: "fallback-mock",
    reason:
      "The extracted website content references contact details but does not provide finalized public numbers or inboxes.",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/news", label: "News" },
  { href: "/community-csr", label: "Community & CSR" },
  { href: "/contact", label: "Contact" },
];

export const companyProfile = {
  name: "Beklac Dairy",
  tagline: "Freshness You Can Trust, Quality You Can Taste",
  foundedLabel: "Founded with a passion for excellence",
  mission:
    "Deliver high-quality dairy products that meet customer needs, support local farmers, and maintain the highest standards of hygiene and food safety.",
  vision:
    "To become a trusted and leading dairy brand known for consistent quality, innovation, and sustainability.",
  summary:
    "Beklac Dairy produces fresh, nutritious dairy products through careful milk sourcing, strict quality testing, hygienic processing, and reliable distribution.",
};

export const homeContent = {
  heroTitle: "Freshness You Can Trust. Quality You Can Taste.",
  heroSubtitle:
    "Beklac Dairy is dedicated to producing fresh, nutritious dairy products by partnering with local farmers and applying rigorous quality control from collection to packaging.",
  heroTag: "Beklac Dairy",
  aboutTitle: "Built on Quality, Grounded in Community",
  aboutBody:
    "We work closely with local milk suppliers to ensure safe, natural, and delicious products for homes and businesses. Every process step is designed for hygiene, consistency, and trust.",
  pillars: [
    {
      title: "Quality First",
      body: "Strict testing and quality control at every stage of production.",
      source: "pdf-derived" as CopySource,
    },
    {
      title: "Farmer Partnership",
      body: "Sustainable collaboration with local farming communities.",
      source: "pdf-derived" as CopySource,
    },
    {
      title: "Hygienic Processing",
      body: "From raw milk intake to packaging, food safety comes first.",
      source: "pdf-derived" as CopySource,
    },
    {
      title: "Reliable Supply",
      body: "Consistent freshness and taste for households and businesses.",
      source: "pdf-derived" as CopySource,
    },
  ],
};

export const aboutContent = {
  heroTitle: "A Modern Dairy with Local Roots",
  heroSubtitle:
    "What started as a focused quality initiative has grown into a trusted dairy operation supporting healthier communities through safe and nutritious products.",
  story:
    "At Beklac Dairy, we are dedicated to producing high-quality, fresh, and nutritious dairy products that support healthy living. We collect the finest raw milk, process it with modern methods, and deliver products you can trust every day.",
  ceoMessage: {
    name: "Tewodros Zewde",
    role: "Chief Executive Officer",
    paragraphs: [
      "Beklac Dairy was founded by Mr. Tewodros Zewdie, whose distinguished journey in the dairy industry has been shaped by international education, practical experience, and a lifelong commitment to advancing dairy development. Drawing on knowledge gained through specialized training abroad and years of industry management, he established Beklac Dairy with a vision to deliver excellence in dairy production. Today, Beklac Dairy is dedicated to producing safe, nutritious, and high-quality dairy products that are both accessible and affordable, while supporting healthy communities, empowering local dairy farmers, and contributing to the sustainable growth of Ethiopia’s dairy sector.",
    ],
  },
  missionPoints: [
    "Deliver high-quality dairy products that meet customer needs.",
    "Support local farmers and strengthen the agricultural community.",
    "Maintain the highest standards of hygiene and food safety.",
    "Continuously improve through innovation and technology.",
  ],
  values: [
    {
      title: "Quality",
      body: "We never compromise on product quality.",
    },
    {
      title: "Integrity",
      body: "We operate with honesty and transparency.",
    },
    {
      title: "Sustainability",
      body: "We protect resources for future generations.",
    },
    {
      title: "Customer Satisfaction",
      body: "Our customers are at the center of every decision.",
    },
  ],
};

export const productsContent = {
  heroTitle: "Dairy Products Crafted with Care",
  heroSubtitle:
    "From fresh milk to cultured and cream-based products, Beklac Dairy delivers dependable quality, nutrition, and taste.",
  process: {
    body: "Fresh milk is collected from trusted local dairy farms and carefully pasteurized and processed in Beklac Dairy. Once the desired texture and taste are achieved, the yogurt is cooled to preserve its freshness and finally packed under hygienic conditions, ready to enjoy.",
    steps: [
      {
        title: "Collect",
        body: "Fresh milk arrives from trusted local dairy farms.",
      },
      {
        title: "Process",
        body: "The milk is carefully pasteurized and processed at Beklac Dairy.",
      },
      {
        title: "Cool",
        body: "Yogurt is cooled once the desired texture and taste are achieved.",
      },
      {
        title: "Pack",
        body: "Products are packed hygienically and prepared for customers.",
      },
    ],
  },
  categories: [
    "All Products",
    "Fresh Milk",
    "Yogurt",
    "Cream",
    "Butter",
    "Others",
  ],
  products: [
    {
      name: "Fresh Milk",
      description:
        "Collected from trusted suppliers, pasteurized with strict controls, and delivered with dependable freshness.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB9PSNEdrNnm6kB_l3o-s4G3Sgt7Wh3RUKEedHo2mSMiIP_qnWBZYTXeupLiUrDjyHBNTp9_1PWssmvOuEwGLY0cp-bqkTCeC-9PQqSDv8cWltEM10wd3Vo_Al19c2aJfqsLhaF7DNTy8mrOgzpO3ee1Nyiq0w86ksbk2-i0ItvtZ8gGaQ_BRGMvwOCmCwKO0H9TaIjSWExPLnmWbICHGvd4O5vNCjJ5ape_GUywCqXTA-YCy8JEQepk4ZaNZelfX1JLqxzGUe7iO5o",
      source: "pdf-derived" as CopySource,
    },
    {
      name: "Yogurt",
      description:
        "Creamy cultured yogurt varieties produced with consistency, hygiene, and nutritional quality in mind.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDqp--gSwE0xczx5Noz6mcbxKLFaaXbnGBVYYxFUTYgYuw7HGz1VqLkYdHekj8xb4GuOcKsLSatGcqlO4KHpyFereCrcD4FgygNlIwhY_MvvU8rDVM6jlalAc7y6m1r-_Iz-bHRmhssG8vdHVARmNFrNVlSdTqHXKIjJ6Cvi0U5GtwnyjpCcYcpLA5MuCRiBZb3TENF7Ww6LGLH0_Y6zLSGtHWHr56pwcnNAOfSJXSfjh-27vT3SgYjnHceiTDldOuhEKQA_A2StM41",
      source: "pdf-derived" as CopySource,
    },
    {
      name: "Cream",
      description:
        "Rich, versatile cream produced under careful process controls for culinary and household use.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD1wkDC0ZIY2IQpMQNBs5WfRnUWcur84Pdz-p9JOkvAKUe9rZT1R-Jk5yHkf_dRwRUI0yRp-r7z89Jpo88CUh_7fDYZj7CUGci_sbDv4YoWTutkTtP0IsICRJRTxE6El4zyZPRFBZVsVT3M-eDroLOKAkdI5MKDsrzrYk5inqY4edprOk3dKETBp42CUFkKxNgQdCMutddW-UlZ2KfyqId-bht5nVB00IyygmFdcXuEP1t144lnWp_fSYzkiPJsNb-DTp1SxC7Qs2nj",
      source: "pdf-derived" as CopySource,
    },
    {
      name: "Butter",
      description:
        "Cream-based butter line produced for dependable texture, flavor, and everyday use.",
      image: "/Cup PNG.png",
      source: "pdf-derived" as CopySource,
    },
  ],
};

export const communityContent = {
  heroTitle: "Growing with Farmers, Serving Communities",
  heroSubtitle:
    "Beklac Dairy supports local milk suppliers through fair partnerships while advancing environmentally responsible operations.",
  pillars: [
    {
      title: "Local Farmer Support",
      body: "We work directly with local suppliers and strengthen the agricultural ecosystem through dependable partnerships.",
      source: "pdf-derived" as CopySource,
    },
    {
      title: "Responsible Processing",
      body: "Our operations are designed for consistency, efficiency, and environmental responsibility.",
      source: "pdf-derived" as CopySource,
    },
    {
      title: "Healthier Communities",
      body: "Nutritious dairy access contributes to healthier households and stronger local livelihoods.",
      source: "pdf-derived" as CopySource,
    },
  ],
};

export const newsContent = {
  heroTitle: "News",
  heroSubtitle:
    "Follow Beklac Dairy updates on production milestones, partners, customer feedback, community work, and new products.",
  updateTopics: [
    "Production milestones",
    "New customers",
    "Supermarket partners",
    "Consumer feedback",
    "CSR and community work",
    "New products",
  ],
  posts: [
    {
      title: "Beklac Dairy Officially Launches First Production!",
      date: "June 1, 2026",
      dateTime: "2026-06-01",
      image: "/image1.jpg",
      excerpt:
        "Beklac Dairy has successfully produced its very first product and is beginning distribution to customers across the community.",
      content:
        "We are thrilled to announce that our very first product was successfully produced on June 1, 2026! Beklac Dairy products are now rolling out and we are starting distribution to supermarkets, hotels, restaurants, and local shops to ensure everyone has easy access to our fresh, high-quality dairy. Stay tuned for more updates as we expand to a location near you!",
    },
  ],
};

export const contactContent = {
  heroTitle: "Talk to Beklac Dairy",
  heroSubtitle:
    "For product inquiries, distribution discussions, or partnership opportunities, our team is ready to help.",
  officeHint: "North Shewa, Ethiopia",
  email: "info@BeklacDairy.com",
  phone: "+251 990179977",
  contactSource: "fallback-mock" as CopySource,
};

export const newsletterContent = {
  title: "STAY UPDATED WITH BEKLAC DAIRY",
  body: "Subscribe to our newsletter to receive updates on new product launches, supermarket availability, and community news.",
};
