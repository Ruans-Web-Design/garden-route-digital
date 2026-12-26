import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { navigate } from "wouter/use-hash-location";
import {
  ArrowUpRight,
  ArrowDown,
  Check,
  Menu,
  X,
  Plus,
  Layers,
  ArrowRight,
  PenLine,
  Send,
  MapPin,
  Mail,
  MessageCircle,
  Phone,
  Instagram,
  Facebook,
  type LucideIcon,
} from "lucide-react";

// Public files live under Vite's base path, which is "/" locally and
// "/garden-route-digital/" on GitHub Pages. Root-absolute paths break there.
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const brandName = "Garden Route Digital";
// Routes live in the hash (#/services) so deep links work on GitHub Pages.
// Section links such as "/#packages" or "/services#slug" go through goFragment.
function goFragment(to: string) {
  const [path, frag] = to.split("#");
  if (path) navigate(path);
  if (frag) {
    setTimeout(
      () => document.getElementById(frag)?.scrollIntoView({ block: "start" }),
      120,
    );
  }
}
function fragProps(to: string) {
  return {
    href: "#" + to,
    onClick: (e: React.MouseEvent) => {
      e.preventDefault();
      goFragment(to);
    },
  };
}

function BrandMark({ className }: { className: string }) {
  return (
    <Link href="/" className={`brand-lockup ${className}`}>
      <img
        src={asset("images/garden-route-digital-logo.png")}
        alt={brandName}
        width={600}
        height={600}
      />
    </Link>
  );
}

const packages = [
  {
    name: "Starter",
    pages: "2 pages",
    amount: "500",
    monthly: "120",
    desc: "A thoughtful first step online.",
    features: [
      "Home + Contact",
      "Responsive, mobile-friendly design",
      "Basic SEO & indexing submission",
      "Contact form",
    ],
  },
  {
    name: "Standard",
    pages: "3 pages",
    amount: "750",
    monthly: "150",
    desc: "More room to tell your story.",
    features: [
      "Home + About + Contact",
      "Responsive, mobile-friendly design",
      "Basic SEO & indexing submission",
      "Clean, professional layout",
    ],
  },
  {
    name: "Growth",
    pages: "4 pages",
    amount: "1,000",
    monthly: "180",
    desc: "Built for your next chapter.",
    features: [
      "Home + About + Services + Contact",
      "Responsive, mobile-friendly design",
      "Basic SEO & indexing submission",
      "Clear enquiry-focused structure",
    ],
  },
];
function FaqLink({ to, children }: { to: string; children: string }) {
  return <a {...fragProps(to)}>{children}</a>;
}

type Faq = { q: string; a: ReactNode };

const homeFaqs: Faq[] = [
  {
    q: "What Is Included in Basic SEO?",
    a: (
      <>
        Every website includes page titles and descriptions, clear headings,
        readable URLs, image descriptions, internal links and a sitemap. No
        ranking on Google can be guaranteed. See{" "}
        <FaqLink to="/services#packages">the packages</FaqLink>.
      </>
    ),
  },
  {
    q: "How Much Does a Website Cost?",
    a: (
      <>
        Packages start at R500 once-off plus R120 per month for hosting and
        care. Standard is R750 plus R150 per month, and Growth is R1,000 plus
        R180 per month. Compare them in <FaqLink to="/#packages">our packages</FaqLink>.
      </>
    ),
  },
  {
    q: "What Is the Monthly Fee For?",
    a: (
      <>
        The monthly care fee covers hosting and ongoing maintenance and support.
        The editing allowance, backup arrangements and cancellation terms are
        agreed before a project starts.
      </>
    ),
  },
  {
    q: "Do I Need to Provide My Own Content?",
    a: (
      <>
        Yes. You provide your business information, wording, logo and
        photographs, and we organise them into clear pages. If you want help
        writing, blogs start at R750 for a 500-word post through{" "}
        <FaqLink to="/services#content-writing">content writing</FaqLink>.
      </>
    ),
  },
  {
    q: "Can I Add More Pages Later?",
    a: (
      <>
        Yes. Extra brochure pages are R150 each. Complex features or pages may
        need a separate quote, agreed with you first. See{" "}
        <FaqLink to="/services#extra-pages">extra pages</FaqLink>.
      </>
    ),
  },
  {
    q: "How Long Does a Website Take?",
    a: (
      <>
        A delivery schedule is agreed once your content and project scope are
        ready. You review the design before launch. To start, use{" "}
        <FaqLink to="/contact">the contact form</FaqLink>.
      </>
    ),
  },
  {
    q: "Do You Offer Website Design in George?",
    a: (
      <>
        Yes. Garden Route Digital is based in the Garden Route and works with
        small businesses in George. We also work online, so clients elsewhere
        in South Africa can work with us too. Start with{" "}
        <FaqLink to="/contact">the contact form</FaqLink>.
      </>
    ),
  },
  {
    q: "Is Affordable Website Design Possible for a Small Business?",
    a: (
      <>
        Yes. Packages start at R500 once-off, with R120 a month for hosting and
        care. Basic SEO is included when your website is built. Compare the{" "}
        <FaqLink to="/services#packages">affordable website design packages</FaqLink>.
      </>
    ),
  },
  {
    q: "Do You Offer Website Design and Hosting?",
    a: (
      <>
        Yes. Hosting is included in the monthly care fee, along with ongoing
        maintenance and support. Your domain registration and renewals are
        confirmed in your project quote.
      </>
    ),
  },
];

const servicesFaqs: Faq[] = [
  {
    q: "What Does Each Package Cost?",
    a: (
      <>
        Starter is R500 once-off plus R120 per month. Standard is R750 plus R150
        per month. Growth is R1,000 plus R180 per month. Prices are in South
        African rand, and <FaqLink to="/services#packages">the packages</FaqLink>{" "}
        list what each one includes.
      </>
    ),
  },
  {
    q: "Is Basic SEO Included in Every Package?",
    a: (
      <>
        Yes. Page titles and descriptions, clear headings, readable URLs, image
        descriptions, internal links and a sitemap come with every website you
        have built by us.
      </>
    ),
  },
  {
    q: "How Much Does Google Business Profile Cost?",
    a: (
      <>
        Set-up is R300 once-off and optimisation is R150 once-off. Three-month
        post plans are R250 for 4 posts a month or R450 for 8. Nothing is posted
        until you approve it. See{" "}
        <FaqLink to="/services#google-business-profile">Google Business Profile</FaqLink>.
      </>
    ),
  },
  {
    q: "How Much Do Blog Posts Cost?",
    a: (
      <>
        Blog posts are priced by length, from R750 for 500 words to R2,500 for
        2,000 words. Every post is written by a person and approved by you
        before publishing. Monthly plans are quoted separately. See{" "}
        <FaqLink to="/services#content-writing">content writing</FaqLink>.
      </>
    ),
  },
  {
    q: "Can I Add Extra Pages?",
    a: (
      <>
        Yes. Each extra page is R150. Examples are an LLM page, a testimonials
        page and a blog content page. See{" "}
        <FaqLink to="/services#extra-pages">extra pages</FaqLink>.
      </>
    ),
  },
  {
    q: "Are There Any Other Costs?",
    a: (
      <>
        Domain registration, renewals, email hosting and custom features are
        confirmed in your project quote. Nothing extra is added without your
        agreement. To ask about your project, use{" "}
        <FaqLink to="/contact">the contact form</FaqLink>.
      </>
    ),
  },
  {
    q: "What Are the Website Design Prices in South Africa?",
    a: (
      <>
        Prices are in South African rand. Starter is R500 once-off plus R120 a
        month, Standard is R750 plus R150, and Growth is R1,000 plus R180. Compare{" "}
        <FaqLink to="/services#packages">the website design packages</FaqLink>.
      </>
    ),
  },
  {
    q: "Do You Offer Website Design for Small Businesses?",
    a: (
      <>
        Yes. We build business websites for small businesses that need a
        professional, mobile-friendly site with clear pricing and personal
        support. See{" "}
        <FaqLink to="/services#packages">the packages</FaqLink>.
      </>
    ),
  },
  {
    q: "Do You Offer Website Maintenance?",
    a: (
      <>
        Yes. The monthly care fee covers hosting, ongoing maintenance and
        support, so your website stays in good shape after launch. Editing
        allowances and cancellation terms are agreed before a project starts.
      </>
    ),
  },
  {
    q: "Do You Help With Google Business Profile Optimisation?",
    a: (
      <>
        Yes. Set-up is R300 once-off and optimisation is R150 once-off. Nothing
        is posted until you approve it. See{" "}
        <FaqLink to="/services#google-business-profile">Google Business Profile</FaqLink>.
      </>
    ),
  },
];

const aboutFaqs: Faq[] = [
  {
    q: "Who Is Garden Route Digital?",
    a: (
      <>
        We are an independent web design business in the Garden Route. We
        build professional, mobile-friendly websites for small businesses, with
        clear pricing and personal support. Read{" "}
        <FaqLink to="/about#process">how we work</FaqLink>.
      </>
    ),
  },
  {
    q: "Do You Work With Clients Outside the Garden Route?",
    a: (
      <>
        Yes. We work online, so we work with clients all over South Africa.
        Our main focus is the Garden Route area. Start with{" "}
        <FaqLink to="/contact">the contact form</FaqLink>.
      </>
    ),
  },
  {
    q: "How Does the Process Work?",
    a: (
      <>
        There are four steps: Discover, where we talk about your business; Design,
        where we shape your pages; Refine, where you review the site and we check
        it on different screen sizes and the SEO basics; and Launch and Care,
        where your website goes live with hosting and ongoing support.
      </>
    ),
  },
  {
    q: "Will I Work Directly With a Real Person?",
    a: (
      <>
        Yes. You speak with us from the first conversation to launch.
        Blog posts and Google Business Profile posts are written by a person,
        never generated by AI, and nothing is published until you approve it.
      </>
    ),
  },
  {
    q: "Do I Need Technical Knowledge?",
    a: (
      <>
        No. We keep the process clear and explain each step in plain language.
        You provide your business information and photographs, and we handle the
        build. See <FaqLink to="/services">our services</FaqLink>.
      </>
    ),
  },
  {
    q: "How Do I Get Started?",
    a: (
      <>
        Use <FaqLink to="/contact">the contact form</FaqLink>, message us on
        WhatsApp at +27 82 209 0343, or email g.routedigital@gmail.com. Tell us
        about your business and what you need, and we will suggest a direction.
      </>
    ),
  },
];

function SectionHead({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
function PricingExtras() {
  return (
    <>
      <div className="pricing-note">
        <span>
          <Check size={14} /> Basic SEO included in every package
        </span>
      </div>
      <div className="extras extras-single">
        <div id="extra-pages">
          <h3>Extra Pages*</h3>
          <ul>
            <li>
              <strong>LLM page</strong>
              <span>
                Gives AI assistants a clear, accurate summary of your business
                so they describe it correctly.
              </span>
              <em>R150</em>
            </li>
            <li>
              <strong>Testimonials page</strong>
              <span>Shares client feedback in one trusted place.</span>
              <em>R150</em>
            </li>
            <li>
              <strong>Blog content page</strong>
              <span>A page for articles and updates about your business.</span>
              <em>R150</em>
            </li>
          </ul>
          <p className="extras-note">
            *Examples of extra pages that help your website be found. Each page
            is R150. Prices in ZAR.
          </p>
        </div>
      </div>
      <p className="fineprint">Once-off build fee plus monthly care.</p>
    </>
  );
}

function Pricing() {
  return (
    <section id="packages" className="section pricing">
      <div className="container">
        <SectionHead
          label="A SIMPLE START"
          title="Good Design. Clear Pricing."
          text="A professional website doesn’t need to be complicated. Choose the space your business needs, and let’s make it feel like you."
        />
        <div className="package-grid">
          {packages.map((p, i) => (
            <article
              id={p.name.toLowerCase()}
              className={"package " + (i === 1 ? "featured" : "")}
              key={p.name}
            >
              <div className="package-top">
                <span className="eyebrow">
                  0{i + 1} / {p.pages}
                </span>
                {i === 1 && <span className="popular">THE SWEET SPOT</span>}
              </div>
              <h3>{p.name}</h3>
              <p className="package-desc">{p.desc}</p>
              <div className="price">
                <span className="currency">R</span>
                {p.amount}
                <small>ONCE-OFF BUILD</small>
              </div>
              <p className="monthly">
                + R{p.monthly}
                <span> / month hosting & care</span>
              </p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check size={13} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                className={"button " + (i === 1 ? "solid" : "")}
                href={"/contact?package=" + p.name}
              >
                Choose {p.name}
                <ArrowUpRight size={15} />
              </Link>
            </article>
          ))}
        </div>
        <PricingExtras />
      </div>
    </section>
  );
}

function HomePackages() {
  return (
    <section id="packages" className="section pricing">
      <div className="container">
        <SectionHead
          label="A SIMPLE START"
          title="Good Design. Clear Pricing."
          text="A professional website doesn’t need to be complicated. Choose the space your business needs, and let’s make it feel like you."
        />
        <div className="svc-cards">
          {packages.map((p, i) => (
            <details className="svc-card" key={p.name}>
              <summary>
                <div className="svc-card-top">
                  <span>0{i + 1}</span>
                  <span className="eyebrow">{p.pages}</span>
                  <Plus size={16} className="svc-toggle" />
                </div>
                <span className="svc-title">{p.name}</span>
                <span className="svc-short">{p.desc}</span>
                <span className="svc-price-line">
                  R{p.amount} once-off + R{p.monthly} / month
                </span>
              </summary>
              <div className="svc-card-body">
                <ul className="svc-list">
                  {p.features.map((f) => (
                    <li key={f}>
                      <Check size={13} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  className={"button " + (i === 1 ? "solid" : "")}
                  {...fragProps(`/services#${p.name.toLowerCase()}`)}
                >
                  Get a Quote
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </details>
          ))}
        </div>
        <HomeAddOns />
      </div>
    </section>
  );
}

type SubService = {
  name: string;
  price: string;
  text: string;
};

type ServiceItem = {
  slug: string;
  title: string;
  icon: LucideIcon;
  short: string;
  details: string;
  items: string[];
  price: string;
  subs: SubService[];
};

const serviceList: ServiceItem[] = [
  {
    slug: "content-writing",
    title: "Content Writing",
    icon: PenLine,
    short:
      "Blogs written by a real person, never by AI. Every piece is sent to you for approval before it goes anywhere.",
    details:
      "Human-written blog posts that help your website be found and show what you know about your work. Nothing is published until you have approved it.",
    items: [
      "500 to 2,000-word blog posts",
      "Priced by length",
      "Monthly plans on request",
    ],
    price:
      "500-word blog R750. 750-word blog R1,000. 1,000-word blog R1,500. 1,500-word blog R2,000. 2,000-word blog R2,500. Monthly plans are quoted separately.",
    subs: [
      {
        name: "500-word blog",
        price: "R750",
        text: "Written by a real person, never by AI. Sent to you for approval first.",
      },
      {
        name: "750-word blog",
        price: "R1,000",
        text: "Written by a real person, never by AI. Sent to you for approval first.",
      },
      {
        name: "1,000-word blog",
        price: "R1,500",
        text: "A fuller article, written by hand and approved by you before it goes live.",
      },
      {
        name: "1,500-word blog",
        price: "R2,000",
        text: "An in-depth article, written by hand and approved by you before it goes live.",
      },
      {
        name: "2,000-word blog",
        price: "R2,500",
        text: "Our longest blog, written by hand and approved by you before it goes live.",
      },
      {
        name: "Monthly content plans",
        price: "Quoted separately",
        text: "For a regular schedule of blog writing.",
      },
    ],
  },
  {
    slug: "google-business-profile",
    title: "Google Business Profile",
    icon: MapPin,
    short:
      "Get found on Google Maps and in local searches, then keep your profile active with posts that link to what you offer.",
    details:
      "We set up or optimise your Google Business Profile, then plan posts with images and links to the specific services or products you want to be found for. Nothing is posted until you have approved it.",
    items: ["Profile set up", "Optimization", "Posts with images and links"],
    price:
      "Set up R300 once-off. Optimization R150 once-off. 3-month post plans from R250.",
    subs: [
      {
        name: "Set up",
        price: "R300 once-off",
        text: "Puts your business on Google Maps and search, so local customers can find and contact you.",
      },
      {
        name: "Optimization",
        price: "R150 once-off",
        text: "Completes your details, categories and photos so you appear for the searches that matter.",
      },
      {
        name: "3 months, 4 posts a month",
        price: "R250",
        text: "12 posts, each targeting a specific service or product, with an image and a link.",
      },
      {
        name: "3 months, 8 posts a month",
        price: "R450",
        text: "24 posts, each targeting a specific service or product, with an image and a link.",
      },
    ],
  },
];

const extraPagesAddOn: ServiceItem = {
  slug: "extra-pages",
  title: "Extra Pages",
  icon: Layers,
  short:
    "Extra pages that help your website be found, trusted and understood. Each page is R150.",
  details: "",
  items: [],
  price: "Each extra page R150.",
  subs: [
    {
      name: "LLM page",
      price: "R150",
      text: "Gives AI assistants a clear, accurate summary of your business so they describe it correctly.",
    },
    {
      name: "Testimonials page",
      price: "R150",
      text: "Shares client feedback in one trusted place.",
    },
    {
      name: "Blog content page",
      price: "R150",
      text: "A page for articles and updates about your business.",
    },
  ],
};

const addOns: ServiceItem[] = [
  extraPagesAddOn,
  ...serviceList.filter((s) => s.slug === "google-business-profile"),
  ...serviceList.filter((s) => s.slug === "content-writing"),
];

function HomeAddOns() {
  return (
    <div className="addon-block">
      <SectionHead
        label="ADD-ONS"
        title="Extras for Any Package."
        text="Pages, Google visibility and written content you can add to any package. Each one is quoted clearly, with no surprises."
      />
      <div className="svc-cards">
        {addOns.map((s, i) => (
          <details className="svc-card" key={s.slug}>
            <summary>
              <div className="svc-card-top">
                <span>0{i + 1}</span>
                <s.icon size={22} strokeWidth={1} />
                <Plus size={16} className="svc-toggle" />
              </div>
              <span className="svc-title">{s.title}</span>
              <span className="svc-short">{s.short}</span>
            </summary>
            <div className="svc-card-body">
              <ul className="svc-subs">
                {s.subs.map((sub) => (
                  <li key={sub.name}>
                    <strong>{sub.name}</strong>
                    <em>{sub.price}</em>
                    <span>{sub.text}</span>
                  </li>
                ))}
              </ul>
              <a className="button solid" {...fragProps(`/services#${s.slug}`)}>
                Get a Quote
                <ArrowUpRight size={15} />
              </a>
            </div>
          </details>
        ))}
      </div>
      <p className="fineprint">Once-off build fee plus monthly care.</p>
      <div className="seo-note">
        <span className="asterisk">✳</span>
        <p>
          <strong>Basic SEO is included.</strong>
          <br />
          Every website includes the basics that help search engines understand
          your business. No unrealistic promises.
        </p>
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <SectionHead
          label="WHAT WE CAN HELP WITH"
          title="A Little Less Complicated."
          text="Each service in detail, with what is included and what it costs."
        />
        <div className="svc-page-list">
          {serviceList.map((s, i) => (
            <article id={s.slug} className="svc-page-item" key={s.slug}>
              <div className="svc-page-head">
                <div className="service-num">
                  <span>0{i + 1}</span>
                  <s.icon size={23} strokeWidth={1} />
                </div>
                <h3>{s.title}</h3>
              </div>
              <div className="svc-page-body">
                <p>{s.details}</p>
                <ul className="svc-subs">
                  {s.subs.map((sub) => (
                    <li key={sub.name}>
                      <strong>{sub.name}</strong>
                      <em>{sub.price}</em>
                      <span>{sub.text}</span>
                    </li>
                  ))}
                </ul>
                <Link className="button" href="/contact">
                  Ask About {s.title}
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="seo-note">
          <span className="asterisk">✳</span>
          <p>
            <strong>Basic SEO is included.</strong>
            <br />
            Every website includes the basics that help search engines
            understand your business. No unrealistic promises.
          </p>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="section process">
      <div className="container narrow">
        <SectionHead
          label="HOW WE GET THERE"
          title="Made Together. Built with Care."
          text="No complicated jargon. No disappearing after the first call. Just a straightforward process from that first idea to your finished website."
        />
        <div className="timeline">
          {[
            [
              "Let’s Talk",
              "We start with your business, your people and what you need your website to do. Together, we find the right package and a clear direction.",
            ],
            [
              "Make It Feel Like You",
              "Your story becomes a considered design. We bring the pages together, making room for your content and the little details that set you apart.",
            ],
            [
              "Refine & Get Ready",
              "You review the website. We refine the details, test it across screen sizes, check the SEO basics, and get everything ready for launch.",
            ],
            [
              "Launch. Then Look After It.",
              "Your website goes live when you’re happy. Hosting and ongoing care keep it in good shape, with support whenever you need to discuss the next step.",
            ],
          ].map(([title, text], i) => (
            <article key={title}>
              <span className="timeline-number">0{i + 1}</span>
              <div>
                <span className="eyebrow">
                  {["DISCOVER", "DESIGN", "REFINE", "LAUNCH & CARE"][i]}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
const concepts = [
  {
    variant: "botanical",
    name: "Field & Stem",
    type: "Plant shop",
    category: "Independent plant shop",
    headline: "Bring the Outside In.",
    description: "Houseplants, thoughtful pots and advice to help them thrive.",
    action: "Explore the collection",
    nav: "Plants · Pots · Plant care",
    image: asset("images/field-and-stem.webp"),
    alt: "Houseplants in terracotta pots by a sunlit window",
    credit:
      "https://unsplash.com/photos/a-table-topped-with-lots-of-potted-plants-TvUmgksyJ_8",
  },
  {
    variant: "retreat",
    name: "The Still House",
    type: "Cabin retreat",
    category: "A woodland hideaway",
    headline: "A Stay Apart.",
    description: "An A-frame cabin made for quiet mornings and long weekends.",
    action: "Discover the cabin",
    nav: "The cabin · Around here",
    image: asset("images/the-still-house.webp"),
    alt: "An A-frame cabin tucked into a clearing in the woods",
    credit:
      "https://unsplash.com/photos/a-small-cabin-in-the-middle-of-a-forest-STB9w0fjxxc",
  },
] as const;

function Work() {
  return (
    <section id="work" className="section work">
      <div className="container">
        <SectionHead
          label="HOMEPAGE CONCEPTS"
          title="Two Businesses. Two Different First Impressions."
          text="A welcoming storefront and a quiet retreat, designed around different customer needs. These are design concepts, not client projects."
        />
        <div className="concept-grid">
          {concepts.map((concept, index) => (
            <figure className="concept-figure" key={concept.variant}>
              <div className={`concept ${concept.variant}`}>
                <img
                  className="concept-photo"
                  src={concept.image}
                  alt={concept.alt}
                  width={1280}
                  height={853}
                  loading="lazy"
                />
                <div className="mock-nav">
                  <strong>{concept.name}</strong>
                  <span>{concept.nav}</span>
                </div>
                <div className="mock-content">
                  <p className="mock-category">{concept.category}</p>
                  <p className="mock-title">{concept.headline}</p>
                  <p className="mock-description">{concept.description}</p>
                  <span className="mock-cta">
                    {concept.action} <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </div>
              <figcaption className="concept-caption">
                <span className="concept-index">0{index + 1}</span>
                <div>
                  <h3>{concept.name}</h3>
                  <p>{concept.type} / Homepage concept</p>
                </div>
                <a
                  href={concept.credit}
                  aria-label={`Photo source for ${concept.name}`}
                >
                  Photo credit <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
function About({ full = false }: { full?: boolean }) {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <div className="about-art">
          <img
            className="big-monogram"
            src={asset("images/garden-route-digital-logo.png")}
            alt=""
            width={600}
            height={600}
          />
          <span className="about-art-label">INDEPENDENT BY DESIGN</span>
        </div>
        <div>
          <span className="eyebrow">THE PEOPLE BEHIND THE PIXELS</span>
          {full ? (
            <h1>
              A Personal Approach.
              <br />
              <em>A Purposeful Website.</em>
            </h1>
          ) : (
            <h2>
              Hello, We’re Garden Route Digital.
              <br />
              <em>Let’s Make Something Good.</em>
            </h2>
          )}
          <p>
            {brandName} is built around a simple idea: a small business
            deserves a website that feels professional, personal and easy to
            use.
          </p>
          <p>
            This is a direct, collaborative approach to web design. We start
            with what your business actually needs, keep things clear, and build
            a website with care—not unnecessary complexity.
          </p>
          <p>
            From the first conversation to the finishing touches, the focus
            stays on your story, your customers and a website you can feel proud
            of.
          </p>
          <Link href="/contact" className="text-link">
            Let’s talk about your idea <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
function AboutDetails() {
  return (
    <>
      <section className="section about-details">
        <div className="container">
          <SectionHead
            label="WHO WE ARE"
            title="Why We Do What We Do."
            text="A small business with a clear direction, and clear answers about how we work."
          />
          <div className="about-pillars">
            <article className="about-pillar">
              <span className="about-pillar-label">OUR VISION</span>
              <h3>Every Small Business Deserves a Website It Can Be Proud Of.</h3>
              <p>
                A website should tell your story clearly, load well on a phone,
                and be easy for the right customers to find. We want small
                businesses across the Garden Route and beyond to have that
                without the confusion.
              </p>
            </article>
            <article className="about-pillar">
              <span className="about-pillar-label">OUR MISSION</span>
              <h3>Thoughtful Websites, Clear Pricing, Real Support.</h3>
              <p>
                We design professional, mobile-friendly websites with basic SEO
                included, clear packages, and personal support from the first
                conversation through to launch and beyond.
              </p>
            </article>
            <article className="about-pillar">
              <span className="about-pillar-label">OUR BACKGROUND</span>
              <h3>Independent, Based in the Garden Route.</h3>
              <p>
                Garden Route Digital is an independent web design business based in
                the Garden Route. We work with small businesses
                online, so clients anywhere in South Africa can work with us.
                You speak directly with us from the first conversation
                to launch.
              </p>
            </article>
          </div>
        </div>
      </section>
      <Work />
      <section className="section about-contact">
        <div className="container">
          <SectionHead
            label="CONTACT"
            title="All the Ways to Reach Us."
            text="Choose whichever is easiest for you. We usually reply within one working day."
          />
          <ul className="contact-methods">
            <li className="contact-method">
              <Mail size={22} aria-hidden="true" />
              <h3>Email</h3>
              <p>Best for a detailed enquiry, or to send files and examples.</p>
              <a href="mailto:g.routedigital@gmail.com">
                g.routedigital@gmail.com
              </a>
            </li>
            <li className="contact-method">
              <MessageCircle size={22} aria-hidden="true" />
              <h3>WhatsApp</h3>
              <p>Best for a quick question or a short conversation.</p>
              <a
                href="https://wa.me/27822090343"
                target="_blank"
                rel="noopener noreferrer"
              >
                +27 82 209 0343
              </a>
            </li>
            <li className="contact-method">
              <Phone size={22} aria-hidden="true" />
              <h3>Phone</h3>
              <p>Best if you would rather talk it through.</p>
              <a href="tel:+27822090343">+27 82 209 0343</a>
            </li>
            <li className="contact-method">
              <Send size={22} aria-hidden="true" />
              <h3>Enquiry form</h3>
              <p>Best if you want to describe your project in your own words.</p>
              <Link href="/contact#enquiry">Send an enquiry</Link>
            </li>
            <li className="contact-method">
              <MapPin size={22} aria-hidden="true" />
              <h3>Location</h3>
              <p>
                Based in the Garden Route. We work online, so clients
                anywhere in South Africa can work with us.
              </p>
            </li>
            <li className="contact-method">
              <Instagram size={22} aria-hidden="true" />
              <h3>Social media</h3>
              <p>Follow along for updates and new work.</p>
              <SocialLinks />
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
function FAQ({ items }: { items: Faq[] }) {
  return (
    <section className="section faq">
      <div className="container narrow">
        <SectionHead
          label="A FEW THINGS YOU MIGHT BE WONDERING"
          title="Good Questions. Straight Answers."
        />
        <div>
          {items.map((item) => (
            <details key={item.q}>
              <summary>
                <h3>{item.q}</h3>
                <Plus size={17} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
const whatsAppNumber = "27822090343";
function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "opened">("idle");
  const selected =
    new URLSearchParams(window.location.search).get("package") || "";
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const message = [
      "Hi Garden Route Digital, I'd like to enquire about a website.",
      "",
      `Name: ${text("Name")}`,
      `Email: ${text("Email") || "-"}`,
      `Business: ${text("Business") || "-"}`,
      `Interested in: ${text("Package") || "Not sure yet"}`,
      "",
      text("Project"),
    ].join("\n");
    window.open(
      `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    form.reset();
    setStatus("opened");
  }
  return (
    <form id="quote-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          Your name
          <input
            aria-label="Your name"
            name="Name"
            placeholder="First and last name"
            required
            autoComplete="name"
          />
        </label>
        <label>
          Email address (optional)
          <input
            type="email"
            aria-label="Email address"
            name="Email"
            placeholder="you@yourbusiness.co.za"
            autoComplete="email"
          />
        </label>
      </div>
      <div className="form-grid">
        <label>
          Business name
          <input
            aria-label="Business name"
            name="Business"
            placeholder="Your business or idea"
          />
        </label>
        <label>
          I’m interested in
          <select
            aria-label="Package interest"
            name="Package"
            defaultValue={selected}
          >
            <option value="">Let’s find the right fit</option>
            {packages.map((p) => (
              <option key={p.name}>{p.name}</option>
            ))}
            <option>Website improvements</option>
            <option>Maintenance & support</option>
          </select>
        </label>
      </div>
      <label>
        A little about your project
        <textarea
          aria-label="Project details"
          name="Project"
          placeholder="What do you have in mind? Tell me about your business and what you’d like to create."
          rows={4}
          required
        />
      </label>
      <p className="form-note">
        Your enquiry opens in WhatsApp, so it goes straight to us.{" "}
        <Link href="/privacy">Privacy information</Link>
      </p>
      <button className="button light" type="submit">
        Send on WhatsApp <ArrowUpRight size={16} />
      </button>
      {status === "opened" && (
        <output className="form-result">
          <strong>WhatsApp should have opened with your enquiry.</strong>
          <p>
            Press send there to reach us. If nothing opened, message us on
            +27 82 209 0343.
          </p>
        </output>
      )}
    </form>
  );
}
function Contact({ full = false }: { full?: boolean }) {
  return (
    <section id="contact" className="contact section">
      <div className="container contact-grid">
        <div>
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          {full ? (
            <h1>
              Have an Idea?
              <br />
              <em>Let’s Bring It to Life.</em>
            </h1>
          ) : (
            <h2>
              Have an Idea?
              <br />
              <em>Let’s Bring It to Life.</em>
            </h2>
          )}
          <p>
            A first website. A fresh start. Or a question you’ve been meaning to
            ask. Tell me a little about what you have in mind.
          </p>
          <div className="contact-details">
            <span>GET IN TOUCH</span>
            <p>
              <a href="mailto:g.routedigital@gmail.com">
                g.routedigital@gmail.com
              </a>
              <br />
              <a
                href="https://wa.me/27822090343"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp +27 82 209 0343
              </a>
              <br />
              Based in the Garden Route. Clients anywhere in South Africa.
            </p>
            <SocialLinks />
          </div>
          <span className="contact-signature">Let’s make something good.</span>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}

// Social profile links. Add each URL once the account exists (for example
// "https://www.instagram.com/yourhandle"). Leave a value as "" until then:
// the icon still shows, muted, but is not a link.
const socialLinks = {
  instagram: "https://www.instagram.com/gardenroutedigital/",
  facebook: "https://www.facebook.com/people/Garden-Route-Digital/61597136804858/",
};
const socialItems: {
  name: string;
  key: keyof typeof socialLinks;
  icon: LucideIcon;
}[] = [
  { name: "Instagram", key: "instagram", icon: Instagram },
  { name: "Facebook", key: "facebook", icon: Facebook },
];
function SocialLinks({
  className = "",
  withWhatsApp = false,
}: {
  className?: string;
  withWhatsApp?: boolean;
}) {
  return (
    <ul className={`social-links ${className}`.trim()}>
      {withWhatsApp && (
        <li>
          <a
            href="https://wa.me/27822090343"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Garden Route Digital on WhatsApp"
            title="WhatsApp"
          >
            <MessageCircle size={18} aria-hidden="true" />
          </a>
        </li>
      )}
      {socialItems.map(({ name, key, icon: Icon }) => {
        const url = socialLinks[key];
        return (
          <li key={key}>
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Garden Route Digital on ${name}`}
                title={name}
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ) : (
              <span className="social-pending" title={`${name} coming soon`}>
                <Icon size={18} aria-hidden="true" />
                <span className="sr-only">{name} link coming soon</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const contactFaqs: Faq[] = [
  {
    q: "How Quickly Will You Reply?",
    a: (
      <>
        Enquiries sent through the form usually get a reply within one working
        day. If you have a quick question, WhatsApp is a good place to start.
      </>
    ),
  },
  {
    q: "Do I Need a Plan Before I Get in Touch?",
    a: (
      <>
        No. A rough idea is enough. Tell us about your business, what you want
        the website to do, and anything you already have. We will help shape
        the rest.
      </>
    ),
  },
  {
    q: "Which Way Should I Reach Out?",
    a: (
      <>
        Use the form for a project or a detailed question. Use WhatsApp for a
        quick question, or call if you would rather talk it through.
      </>
    ),
  },
  {
    q: "Is My Information Private?",
    a: (
      <>
        Your enquiry is sent to us on WhatsApp and is not stored on this
        website. We only use your details to reply to you. Read{" "}
        <Link href="/privacy">the privacy information</Link>.
      </>
    ),
  },
];

function ContactPage() {
  return (
    <>
      <section className="page-intro contact-intro">
        <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
        <h1>
          Have an Idea?
          <br />
          <em>Let’s Bring It to Life.</em>
        </h1>
        <p>
          A first website, a fresh start, or a question you’ve been meaning to
          ask. Choose whichever way is easiest for you to reach out.
        </p>
      </section>
      <section id="enquiry" className="contact section">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">SEND AN ENQUIRY</span>
            <h2>
              Tell Us About
              <br />
              <em>Your Business.</em>
            </h2>
            <p>
              Share as much or as little as you like. The more we know, the more
              useful our first reply will be.
            </p>
            <span className="contact-steps-title">WHAT HAPPENS NEXT</span>
            <ol className="contact-steps">
              <li>We read your enquiry and reply within one working day.</li>
              <li>We talk through your goals and which package suits you.</li>
              <li>If it feels right, we agree on the details and begin.</li>
            </ol>
            <div className="contact-details">
              <span>LOCATION</span>
              <p>
                Based in the Garden Route. We work online, so clients
                anywhere in South Africa can work with us.
              </p>
            </div>
            <div className="contact-details">
              <span>FOLLOW ALONG</span>
              <SocialLinks />
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>
      <section className="section contact-methods-section">
        <div className="container">
          <ul className="contact-methods">
            <li className="contact-method">
              <Mail size={22} aria-hidden="true" />
              <h2>Email</h2>
              <p>Best for a detailed enquiry, or to send files and examples.</p>
              <a href="mailto:g.routedigital@gmail.com">
                g.routedigital@gmail.com
              </a>
            </li>
            <li className="contact-method">
              <MessageCircle size={22} aria-hidden="true" />
              <h2>WhatsApp</h2>
              <p>Best for a quick question or a short conversation.</p>
              <a
                href="https://wa.me/27822090343"
                target="_blank"
                rel="noopener noreferrer"
              >
                +27 82 209 0343
              </a>
            </li>
            <li className="contact-method">
              <Phone size={22} aria-hidden="true" />
              <h2>Phone</h2>
              <p>Best if you would rather talk it through.</p>
              <a href="tel:+27822090343">+27 82 209 0343</a>
            </li>
          </ul>
        </div>
      </section>
      <FAQ items={contactFaqs} />
    </>
  );
}

const consentKey = "grd-analytics-consent";
const consentReopenEvent = "grd-consent-reopen";

function readConsent(): "accepted" | "denied" | null {
  try {
    const stored = window.localStorage.getItem(consentKey);
    return stored === "accepted" || stored === "denied" ? stored : null;
  } catch {
    return null;
  }
}
function writeConsent(value: "accepted" | "denied") {
  try {
    window.localStorage.setItem(consentKey, value);
  } catch {
    // Storage unavailable: the banner will show again next visit.
  }
}
// Runs the blocked analytics script (marked in vite/__plugins) once accepted.
function enableAnalytics() {
  const blocked = document.querySelector<HTMLScriptElement>(
    'script[data-consent="analytics"]',
  );
  if (!blocked) return;
  const script = document.createElement("script");
  for (const attr of Array.from(blocked.attributes)) {
    if (attr.name === "type" || attr.name === "data-consent") continue;
    script.setAttribute(attr.name, attr.value);
  }
  blocked.replaceWith(script);
}

function PrivacyConsent() {
  // undefined = not checked yet, so nothing flashes before we know the choice.
  const [choice, setChoice] = useState<"accepted" | "denied" | null | undefined>(
    undefined,
  );
  useEffect(() => {
    const stored = readConsent();
    setChoice(stored);
    if (stored === "accepted") enableAnalytics();
    const reopen = () => setChoice(null);
    window.addEventListener(consentReopenEvent, reopen);
    return () => window.removeEventListener(consentReopenEvent, reopen);
  }, []);
  if (choice !== null) return null;
  const save = (value: "accepted" | "denied") => {
    writeConsent(value);
    if (value === "accepted") enableAnalytics();
    setChoice(value);
  };
  return (
    <section
      className="consent-banner"
      aria-labelledby="consent-title"
      aria-describedby="consent-text"
    >
      <div className="consent-copy">
        <h2 id="consent-title">Your privacy choice</h2>
        <p id="consent-text">
          We would like to use analytics to collect technical information about
          how visitors use this website, such as your browser, device and the
          pages you view. Analytics only runs if you accept. Read more in our{" "}
          <Link href="/privacy">privacy information</Link>.
        </p>
      </div>
      <div className="consent-actions">
        <button
          type="button"
          className="consent-deny"
          onClick={() => save("denied")}
        >
          Deny
        </button>
        <button
          type="button"
          className="consent-accept"
          onClick={() => save("accepted")}
        >
          Accept
        </button>
      </div>
    </section>
  );
}

export default function Studio() {
  const [location] = useLocation();
  const [menu, setMenu] = useState(false);
  const home = location === "/";
  useEffect(() => {
  }, [location]);
  useEffect(() => {
    // Each route has one target keyword (see keyword plan). Titles stay under
    // ~60 characters and descriptions under ~160 so they are not truncated.
    const pageMeta: Record<string, { title: string; description: string }> = {
      "/": {
        // target: website design George
        title: "Website Design George | Garden Route Digital",
        description:
          "Website design in George for small businesses. Mobile-friendly websites from R500 once-off, with basic SEO included and ongoing care.",
      },
      "/services": {
        // target: website design packages
        title: "Website Design Packages & Prices | Garden Route Digital",
        description:
          "Website design packages from R500 once-off plus R120 a month, with basic SEO included. Compare Starter, Standard and Growth.",
      },
      "/about": {
        // target: website design company
        title: "Website Design Company | Garden Route Digital",
        description:
          "Garden Route Digital is an independent web design business in the Garden Route, building clear, mobile-friendly websites for small businesses.",
      },
      "/contact": {
        // target: web designer in George
        title: "Web Designer in George | Garden Route Digital",
        description:
          "Contact Garden Route Digital, a web designer in George. Send an enquiry, WhatsApp or call to talk through your small business website.",
      },
      "/privacy": {
        title: "Privacy Information | Garden Route Digital",
        description:
          "How Garden Route Digital handles enquiry details, analytics choices and your privacy.",
      },
    };
    const current = pageMeta[location];
    document.title = current?.title ?? "Page Not Found | Garden Route Digital";
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute(
      "content",
      current?.description ??
        "Website design for small businesses in George and the Garden Route.",
    );
    setMenu(false);
    window.scrollTo(0, 0);
  }, [location]);
  const nav = [
    ["Services", "/services"],
    ["About", "/about"],
  ];
  return (
    <>
      <a className="skip-link" {...fragProps("#main")}>
        Skip to content
      </a>
      {home && (
        <header className="hero">
          <img
            className="hero-image"
            src={asset("images/coast.jpg")}
            alt="Quiet coastal dunes and ocean at sunset"
            width="1920"
            height="1280"
            fetchPriority="high"
          />
          <div className="hero-overlay" />
          <div className="hero-top">
            <BrandMark className="hero-brand" />
            <Link className="hero-contact" href="/contact">
              LET’S TALK <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="hero-content">
            <span className="eyebrow">
              THOUGHTFULLY DESIGNED. SIMPLY BUILT.
            </span>
            <h1>
              Small Business.
              <br />
              <em>Big Possibilities.</em>
            </h1>
            <p>
              Website design in George for small businesses.
              <br />
              Websites that feel like you. Built with purpose. Made to grow.
            </p>
            <a className="button hero-button" {...fragProps("/#packages")}>
              Find your starting point <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="hero-bottom">
            <span>GOOD DESIGN STARTS WITH A CONVERSATION</span>
            <a {...fragProps("#intro")} aria-label="Explore the website">
              <ArrowDown size={18} />
            </a>
            <span>YOUR NEXT CHAPTER, ONLINE</span>
          </div>
        </header>
      )}
      <nav
        className={"navigation " + (!home ? "inner-nav" : "")}
        aria-label="Main navigation"
      >
        <div className="nav-inner">
          <BrandMark className="nav-brand" />
          <div className={"nav-links " + (menu ? "open" : "")}>
            {nav.map(([text, url]) => (
              <a
                href={"#" + url}
                key={text}
                onClick={(e) => {
                  setMenu(false);
                  e.preventDefault();
                  goFragment(url);
                }}
                className={location === url ? "active" : ""}
              >
                {text}
              </a>
            ))}
            <Link href="/contact" className="nav-quote">
              Get in touch <ArrowUpRight size={13} />
            </Link>
          </div>
          <button
            className="menu-toggle"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      <main id="main">
        {home ? (
          <>
            <section id="intro" className="intro section">
              <div className="container narrow">
                <span className="eyebrow">
                  FOR THE BUSINESSES BUILT WITH HEART
                </span>
                <h2>
                  You Do What You Love.
                  <br />
                  <em>We’ll Help the World See It.</em>
                </h2>
                <p>
                  You’ve put a lot into your business. Your website should
                  reflect that.
                  <br className="desktop-break" /> We create thoughtful,
                  mobile-friendly websites that make a good first impression,
                  <br className="desktop-break" /> tell your story clearly, and
                  turn a curious visitor into a conversation.
                </p>
                <div className="intro-values">
                  <span>MOBILE-FRIENDLY</span>
                  <i />
                  <span>BASIC SEO INCLUDED</span>
                  <i />
                  <span>PERSONAL SUPPORT</span>
                </div>
              </div>
            </section>
            <HomePackages />
            <Process />
            <Work />
            <About />
            <FAQ items={homeFaqs} />
            <Contact />
          </>
        ) : location === "/services" ? (
          <>
            <section className="page-intro">
              <span className="eyebrow">WEBSITES, WITHOUT THE OVERWHELM</span>
              <h1>
                A Place for Your Business
                <br />
                <em>to Grow.</em>
              </h1>
              <p>
                Thoughtful design. Search-friendly foundations. Straightforward
                packages.
              </p>
            </section>
            <Pricing />
            <Services />
            <FAQ items={servicesFaqs} />
            <Contact />
          </>
        ) : location === "/about" ? (
          <>
            <About full />
            <AboutDetails />
            <Process />
            <FAQ items={aboutFaqs} />
            <Contact />
          </>
        ) : location === "/contact" ? (
          <ContactPage />
        ) : location === "/privacy" ? (
          <section className="section container narrow legal">
            <span className="eyebrow">PRE-LAUNCH INFORMATION</span>
            <h1>Your Privacy Matters.</h1>
            <p>
              When you send an enquiry, the details you enter (name, email if
              you add one, business name, package interest and project details)
              are sent to us in a WhatsApp message. We do not store them on our
              website. We use them only to respond to your enquiry.
            </p>
            <h2>Analytics</h2>
            <p>
              When you first visit, you can accept or deny analytics. If you
              accept, the hosting platform’s analytics collect technical usage
              information, such as your browser, device and the pages you view.
              If you deny, no analytics runs. You can change your choice at any
              time with “Privacy settings” in the footer.
            </p>
            <h2>Before Launch</h2>
            <p>
              Data retention practices, service terms and the final privacy
              notice are still to be configured. Do not submit sensitive personal
              information.
            </p>
            <Link href="/contact" className="text-link">
              Back to your enquiry <ArrowUpRight size={16} />
            </Link>
          </section>
        ) : (
          <section className="section container narrow">
            <h1>A Little Off the Beaten Path.</h1>
            <p>That page doesn’t exist.</p>
            <Link href="/" className="button">
              Back to home
            </Link>
          </section>
        )}
      </main>
      <footer>
        <div className="container footer-cta">
          <span>Ready when you are</span>
          <a className="button" href="tel:+27822090343">
            <Phone size={16} aria-hidden="true" />
            Call +27 82 209 0343
          </a>
        </div>
        <div className="container footer-inner">
          <div className="footer-left">
            <BrandMark className="footer-brand" />
            <Link href="/" className="footer-created">
              Created by {brandName}
            </Link>
            <SocialLinks withWhatsApp className="footer-social" />
          </div>
          <div className="footer-right">
            <span>
              © {new Date().getFullYear()} {brandName}
            </span>
            <Link href="/privacy">Privacy</Link>
            <button
              type="button"
              className="footer-link-button"
              onClick={() => window.dispatchEvent(new Event(consentReopenEvent))}
            >
              Privacy settings
            </button>
            <a
              href="#/"
              onClick={(e) => {
                if (home) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href="https://wa.me/27822090343"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <PrivacyConsent />
    </>
  );
}
