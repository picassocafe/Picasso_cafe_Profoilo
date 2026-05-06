import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type MenuItem = {
  name: string;
  price: string;
  note?: string;
};

type MenuSection = {
  title: string;
  description: string;
  items: MenuItem[];
};

const menuSections: MenuSection[] = [
  {
    title: "Milk",
    description: "Comfort drinks for everyday cafe visits.",
    items: [
      { name: "Horlicks", price: "20" },
      { name: "Boost", price: "20" },
      { name: "Milk", price: "10" },
      { name: "Cold Badam Milk", price: "20" },
      { name: "Hot Badam Milk", price: "20" },
    ],
  },
  {
    title: "Coffee",
    description: "Warm classics and chilled cafe favorites.",
    items: [
      { name: "Coffee", price: "20" },
      { name: "Black Coffee", price: "20" },
      { name: "Cold Coffee", price: "50" },
      { name: "Hot Chocolate Coffee", price: "50" },
      { name: "Cold Chocolate Coffee", price: "50" },
    ],
  },
  {
    title: "Fries & Snacks",
    description: "Quick bites with a strong street-food appeal.",
    items: [
      { name: "Paneer Momos", price: "99" },
      { name: "Chicken Momos", price: "99" },
      { name: "Chicken Nuggets", price: "99" },
      { name: "Fried Chicken Lollipop", price: "99" },
      { name: "Fried Chicken Leg", price: "99" },
    ],
  },
  {
    title: "Pizza",
    description: "Value-led pizzas for groups and repeat orders.",
    items: [
      { name: "Veg Pizza", price: "89" },
      { name: "Mushroom Pizza", price: "99" },
      { name: "Paneer Pizza", price: "99" },
      { name: "Corn Cheese Pizza", price: "99" },
      { name: "Chicken Pizza", price: "99" },
    ],
  },
];

const strengths = [
  {
    title: "Art-led identity",
    copy: "The Picasso name and red wordmark create instant recall, while the tagline turns taste into a clear brand promise.",
  },
  {
    title: "Approachable pricing",
    copy: "A concise menu keeps choices simple and accessible, with strong entry prices across beverages, snacks and pizza.",
  },
  {
    title: "Evening-friendly atmosphere",
    copy: "Warm lighting, visible frontage and outdoor seating make the cafe memorable for casual meetups and walk-in traffic.",
  },
  {
    title: "Marketing-ready menu mix",
    copy: "Coffee, chocolate drinks, momos, fried chicken and pizzas support online promotions, combos and repeat ordering.",
  },
];

const gallery = [
  {
    title: "Street Presence",
    src: "/images/picasso-cafe-exterior.jpg",
    alt: "Picasso Cafe exterior with warm lights and outdoor seating",
    copy: "A visible night-time storefront, red signage language and casual outdoor seating communicate a friendly, accessible cafe experience.",
  },
  {
    title: "Interior Comfort",
    src: "/images/picasso-cafe-interior.jpg",
    alt: "Cozy cafe interior with counter and seating",
    copy: "The interior direction focuses on compact comfort, clean service flow and a warm counter experience for dine-in customers.",
  },
  {
    title: "Food & Beverage Appeal",
    src: "/images/picasso-cafe-menu-spread.jpg",
    alt: "Cafe food and drinks arranged for menu presentation",
    copy: "The menu range is built for clear photography, quick ordering and promotional bundles across beverages, snacks and pizza.",
  },
];

const palette = [
  { name: "Picasso Red", value: "#EF001D", use: "Logo, category titles, calls to action" },
  { name: "Espresso", value: "#2A120A", use: "Headlines, premium contrast, print text" },
  { name: "Cream Paper", value: "#FFF6F0", use: "Backgrounds, menu pages, soft surfaces" },
  { name: "Caramel", value: "#8B451D", use: "Price markers, warm secondary accents" },
];

function App() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="min-h-screen bg-[#fff6f0] text-[#24120c] antialiased">
      <section id="cover" className="cover-page relative min-h-screen overflow-hidden bg-[#080403] text-white">
        <motion.img
          src="/images/picasso-cafe-exterior.jpg"
          alt="Warm exterior view for Picasso Cafe portfolio cover"
          className="absolute inset-0 h-full w-full object-cover"
          initial={prefersReducedMotion ? false : { scale: 1.08, opacity: 0.72 }}
          animate={prefersReducedMotion ? undefined : { scale: 1, opacity: 0.9 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080403] via-[#080403]/75 to-[#080403]/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(239,0,29,0.28),transparent_28%),linear-gradient(180deg,rgba(0,0,0,0.10),rgba(0,0,0,0.55))]" />

        <header className="screen-only absolute inset-x-0 top-0 z-20 px-5 py-5 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-white/15 pb-4 text-sm">
            <a href="#cover" className="inline-flex items-center text-white transition hover:text-white">
              <img src="/images/picasso-logo.svg" alt="Picasso Cafe" className="h-10 w-auto" />
            </a>
            <nav className="hidden items-center gap-8 text-white/75 md:flex">
              <a className="transition hover:text-white" href="#brand">
                Brand
              </a>
              <a className="transition hover:text-white" href="#shop">
                Shop
              </a>
              <a className="transition hover:text-white" href="#menu">
                Menu
              </a>
            </nav>
            <button
              type="button"
              onClick={() => window.print()}
              className="border border-white/30 px-4 py-2 font-semibold text-white transition hover:border-white hover:bg-white hover:text-[#180906]"
            >
              Print / PDF
            </button>
          </div>
        </header>

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
          <motion.div
            className="max-w-5xl"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            <LogoLockup light />
            <h1 className="mt-10 max-w-3xl text-balance text-4xl font-semibold leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
              Premium cafe portfolio and menu presentation.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">
              A polished brand profile for marketing, client presentations, online promotion and print-ready business use.
            </p>
            <div className="screen-only mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#menu"
                className="inline-flex items-center justify-center bg-[#ef001d] px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-[#ef001d]"
              >
                View Menu
              </a>
              <a
                href="#shop"
                className="inline-flex items-center justify-center border border-white/35 px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-[#180906]"
              >
                See Shop
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="brand" className="portfolio-section bg-[#fff6f0] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <SectionIntro
              eyebrow="Brand Identity"
              title="Picasso Cafe turns everyday taste into a memorable local brand."
              copy="The identity is built around high-contrast red, deep espresso tones and clean cream space, creating a look that feels energetic, appetizing and easy to reproduce across print and digital media."
            />
            <div className="border-y border-[#2a120a]/15 py-10 lg:py-14">
              <LogoLockup />
              <p className="mt-8 max-w-xl text-lg leading-8 text-[#5a392b]">
                The portfolio keeps the logo dominant, the menu readable and the shop atmosphere central, so the first impression belongs unmistakably to Picasso Cafe.
              </p>
            </div>
          </Reveal>

          <div className="mt-20 divide-y divide-[#2a120a]/15 border-y border-[#2a120a]/15">
            {strengths.map((strength, index) => (
              <Reveal key={strength.title}>
                <div className="grid gap-5 py-8 lg:grid-cols-[160px_0.9fr_1.2fr] lg:gap-10 lg:py-10">
                  <p className="font-black text-[#ef001d]">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="text-2xl font-black tracking-[-0.03em] text-[#2a120a] sm:text-3xl">
                    {strength.title}
                  </h3>
                  <p className="text-lg leading-8 text-[#684332]">{strength.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="shop" className="portfolio-section bg-[#100705] px-5 py-24 text-[#fff6f0] sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionIntro
              eyebrow="Shop Presentation"
              title="A warm storefront and compact cafe experience made for visual storytelling."
              copy="The shop photography direction highlights night visibility, welcoming seating, service clarity and food-led promotion, helping the business feel premium without losing its approachable character."
              invert
            />
          </Reveal>

          <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-28">
            {gallery.map((image, index) => (
              <Reveal key={image.title}>
                <figure
                  className={`grid gap-8 lg:gap-12 ${
                    index % 2 === 0
                      ? "lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]"
                      : "lg:grid-cols-[minmax(280px,0.75fr)_minmax(0,1.25fr)]"
                  } lg:items-end`}
                >
                  <div className={`${index % 2 === 1 ? "lg:order-2" : ""} overflow-hidden`}>
                    <motion.img
                      src={image.src}
                      alt={image.alt}
                      className="h-[58vh] min-h-[420px] w-full object-cover sm:h-[66vh]"
                      initial={prefersReducedMotion ? false : { scale: 1.04 }}
                      whileInView={prefersReducedMotion ? undefined : { scale: 1 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <figcaption className="border-t border-[#fff6f0]/20 pt-7">
                    <p className="text-sm font-black uppercase tracking-[0.28em] text-[#ef001d]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-5 text-4xl font-black tracking-[-0.05em] text-white sm:text-5xl">
                      {image.title}
                    </h3>
                    <p className="mt-5 text-lg leading-8 text-white/70">{image.copy}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="portfolio-section menu-pattern px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-end">
            <SectionIntro
              eyebrow="Menu System"
              title="Clear categories, strong hierarchy and print-friendly pricing."
              copy="The menu is organized for fast scanning, with category-led sections, consistent item naming and prices that stay visually aligned across digital screens and printed pages."
            />
            <div className="overflow-hidden border-y border-[#2a120a]/15 py-6">
              <img
                src="/images/picasso-cafe-menu-spread.jpg"
                alt="Food and drinks used as a visual menu anchor"
                className="h-[360px] w-full object-cover sm:h-[440px]"
              />
            </div>
          </Reveal>

          <div className="mt-16 grid gap-x-14 gap-y-16 lg:mt-24 lg:grid-cols-2">
            {menuSections.map((section, index) => (
              <MenuBlock key={section.title} section={section} index={index} />
            ))}
          </div>

          <Reveal>
            <p className="mt-14 border-t border-[#2a120a]/15 pt-6 text-sm uppercase tracking-[0.22em] text-[#7b5949]">
              Prices shown in Rs. Final item photography can be swapped with original menu assets for production printing.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="system" className="portfolio-section bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionIntro
              eyebrow="Brand System"
              title="A consistent design language for posters, PDFs, menus and social media."
              copy="The system keeps the red wordmark as the strongest visual cue, then supports it with warm neutrals, confident black typography and generous spacing."
            />
          </Reveal>

          <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal>
              <div className="border-y border-[#2a120a]/15 py-9">
                <p className="text-sm font-black uppercase tracking-[0.26em] text-[#ef001d]">Logo Lockup</p>
                <div className="mt-9">
                  <LogoLockup compact />
                </div>
                <p className="mt-8 text-lg leading-8 text-[#684332]">
                  Use the logo on black or cream backgrounds, keep the tagline close, and avoid placing other text too near the wordmark.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="divide-y divide-[#2a120a]/15 border-y border-[#2a120a]/15">
                {palette.map((color) => (
                  <div key={color.name} className="grid gap-5 py-6 sm:grid-cols-[120px_1fr] sm:items-center">
                    <div className="h-20 w-full" style={{ backgroundColor: color.value }} />
                    <div>
                      <h3 className="text-2xl font-black tracking-[-0.03em] text-[#2a120a]">{color.name}</h3>
                      <p className="mt-1 font-mono text-sm text-[#8b451d]">{color.value}</p>
                      <p className="mt-3 text-[#684332]">{color.use}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="portfolio-section bg-[#100705] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <Reveal>
            <LogoLockup light compact />
            <h2 className="mt-10 max-w-3xl text-5xl font-black leading-[0.95] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Ready for marketing, presentations and online promotion.
            </h2>
          </Reveal>
          <Reveal>
            <div className="border-t border-white/20 pt-8">
              <p className="text-xl leading-9 text-white/72">
                This portfolio format is designed to work as a premium web page and as a print-to-PDF presentation. Use it for client meetings, franchise conversations, menu previews and social media campaign planning.
              </p>
              <button
                type="button"
                onClick={() => window.print()}
                className="screen-only mt-9 inline-flex bg-[#ef001d] px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-[#ef001d]"
              >
                Print Portfolio
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

function LogoLockup({ light = false, compact = false, inline = false }: { light?: boolean; compact?: boolean; inline?: boolean }) {
  return (
    <div className={light ? "text-white" : "text-[#160907]"}>
      <div
        className={`font-black uppercase leading-[0.78] tracking-[-0.09em] text-[#ef001d] ${
          inline ? "text-3xl sm:text-4xl" : compact ? "text-5xl sm:text-6xl" : "text-[clamp(4.5rem,15vw,11rem)]"
        }`}
        style={{ fontFamily: "Arial Black, Impact, sans-serif" }}
      >
        Picasso
      </div>
      <p className={`${inline ? "mt-1 text-xs sm:text-sm" : "mt-4 text-sm sm:text-base"} font-black uppercase tracking-[0.46em] text-[#ef001d]`}>Cafe</p>
      {!inline && (
        <p
          className={`mt-4 text-2xl tracking-[-0.03em] sm:text-4xl ${
            light ? "text-white/90" : "text-[#2a120a]"
          }`}
        >
          Where <span className={light ? "font-semibold text-white" : "font-semibold text-[#2a120a]"} style={{ fontFamily: "Brush Script MT, Segoe Script, cursive" }}>Taste</span>{" "}
          Becomes Art
        </p>
      )}
    </div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  copy,
  invert = false,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  invert?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-black uppercase tracking-[0.28em] text-[#ef001d]">{eyebrow}</p>
      <h2
        className={`mt-5 text-balance text-5xl font-black leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-7xl ${
          invert ? "text-white" : "text-[#2a120a]"
        }`}
      >
        {title}
      </h2>
      <p className={`mt-7 text-lg leading-8 ${invert ? "text-white/70" : "text-[#684332]"}`}>{copy}</p>
    </div>
  );
}

function MenuBlock({ section, index }: { section: MenuSection; index: number }) {
  return (
    <Reveal>
      <article className="border-t-4 border-[#ef001d] pt-7">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="font-black text-[#8b451d]">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 text-5xl font-black uppercase leading-none tracking-[-0.06em] text-[#ef001d]">
              {section.title}
            </h3>
          </div>
          <p className="max-w-[220px] pt-2 text-right text-sm leading-6 text-[#7b5949]">{section.description}</p>
        </div>

        <div className="mt-9 divide-y divide-[#2a120a]/10 border-y border-[#2a120a]/10">
          {section.items.map((item) => (
            <div key={item.name} className="grid grid-cols-[1fr_auto] items-baseline gap-5 py-5">
              <div>
                <h4 className="text-xl font-black tracking-[-0.02em] text-[#2a120a] sm:text-2xl">{item.name}</h4>
                {item.note ? <p className="mt-1 text-sm text-[#7b5949]">{item.note}</p> : null}
              </div>
              <div className="flex items-baseline gap-3">
                <span className="hidden h-px w-16 bg-[#2a120a]/20 sm:block" />
                <p className="text-2xl font-black text-[#8b451d]">Rs. {item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 34 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default App;