import Link from "next/link";
import {
  ArrowRight,
  Phone,
  PlayCircle,
  Smartphone,
  MapPin,
  Sprout,
  Bot,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Quote,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading, Container, Badge } from "@/components/ui/section";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { site, stats, whatsappLink } from "@/lib/site";
import {
  productCategories,
  successStories,
  videos,
} from "@/lib/data";

const featuredCrops = [
  { name: "Pomegranate", mr: "डाळिंब", emoji: "🍎", href: "/advisory/pomegranate" },
  { name: "Grapes", mr: "द्राक्ष", emoji: "🍇", href: "/advisory/grapes" },
  { name: "Sugarcane", mr: "ऊस", emoji: "🎋", href: "/advisory/sugarcane" },
  { name: "Vegetables", mr: "भाजीपाला", emoji: "🍅", href: "/advisory/vegetables" },
  { name: "Fruits", mr: "फळे", emoji: "🥭", href: "/advisory" },
  { name: "Organic", mr: "सेंद्रिय", emoji: "🌿", href: "/advisory" },
];

const differentiators = [
  { icon: Bot, title: "Marathi AI Assistant", desc: "Ask farming questions in Marathi & get instant guidance." },
  { icon: Sparkles, title: "Disease Detection", desc: "Upload a crop photo to identify diseases & treatment." },
  { icon: ShieldCheck, title: "Soil Report Analyzer", desc: "Upload soil test PDF for instant recommendations." },
  { icon: TrendingUp, title: "Yield & Profit Tools", desc: "Calculators for dosage, yield and profitability." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-leaf-50 to-background bg-field">
        <Container className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <Badge>
              <Sprout className="h-3.5 w-3.5" /> Since {site.since} · Vedic Agriculture
            </Badge>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-leaf-950 sm:text-5xl lg:text-6xl text-balance">
              Modern Ayurvedic technology for{" "}
              <span className="text-leaf-600">prosperous farmers</span>
            </h1>
            <p className="font-deva mt-4 text-xl font-semibold text-earth-700">
              {site.tagline}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-leaf-900/70">
              {site.mission}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={whatsappLink("नमस्कार, मला तज्ज्ञांचा सल्ला हवा आहे.")} external variant="whatsapp" size="lg">
                <Phone className="h-5 w-5" /> Contact Expert
              </ButtonLink>
              <ButtonLink href="/videos" variant="primary" size="lg">
                <PlayCircle className="h-5 w-5" /> Watch Videos
              </ButtonLink>
              <ButtonLink href="/mobile-app" variant="outline" size="lg">
                <Smartphone className="h-5 w-5" /> Download App
              </ButtonLink>
              <ButtonLink href="/contact#farm-visit" variant="ghost" size="lg">
                <MapPin className="h-5 w-5" /> Request Farm Visit
              </ButtonLink>
            </div>
          </div>

          <div className="relative animate-fade-up">
            <div className="rounded-4xl border border-leaf-100 bg-white p-3 shadow-2xl shadow-leaf-900/10">
              <YouTubeEmbed id={videos[0].id} title="SCT Vedic Introduction" />
              <div className="flex items-center justify-between px-3 py-3">
                <div>
                  <p className="text-sm font-semibold text-leaf-900">{site.founder} explains the vedic method</p>
                  <p className="text-xs text-leaf-900/60">{site.youtube.subscribers} subscribers · {site.youtube.videos} videos</p>
                </div>
                <ButtonLink href={site.youtube.url} external variant="gold" size="sm">
                  Subscribe
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>

        {/* banner strip */}
        <div className="border-y border-leaf-100 bg-leaf-700">
          <Container className="py-3">
            <p className="font-deva text-center text-sm font-semibold text-leaf-50 sm:text-base">
              {site.banner}
            </p>
          </Container>
        </div>
      </section>

      {/* STATS */}
      <Section className="py-12">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.labelEn}
              className="rounded-2xl border border-leaf-100 bg-white p-6 text-center shadow-sm"
            >
              <p className="text-3xl font-extrabold text-leaf-600 sm:text-4xl">{s.value}</p>
              <p className="font-deva mt-1 text-sm font-medium text-leaf-900">{s.labelMr}</p>
              <p className="text-xs text-leaf-900/50">{s.labelEn}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FEATURED CROPS */}
      <Section className="py-12">
        <SectionHeading
          center
          eyebrow="Crop Advisory"
          title="Featured Crops"
          titleMr="निवडक पिके"
          description="Expert guidance, disease management and seasonal schedules for the crops that matter to Maharashtra's farmers."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {featuredCrops.map((c) => (
            <Link
              key={c.name}
              href={c.href}
              className="group flex flex-col items-center gap-2 rounded-2xl border border-leaf-100 bg-white p-6 text-center transition-all hover:-translate-y-1 hover:border-leaf-300 hover:shadow-lg"
            >
              <span className="text-4xl transition-transform group-hover:scale-110">{c.emoji}</span>
              <span className="text-sm font-semibold text-leaf-900">{c.name}</span>
              <span className="font-deva text-xs text-earth-600">{c.mr}</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* DIFFERENTIATORS */}
      <Section className="bg-leaf-950 text-leaf-50">
        <SectionHeading
          center
          dark
          eyebrow="What makes us different"
          title="A complete digital farming ecosystem"
          description="Not just a company profile — a platform built to help farmers make better decisions every day."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((d) => (
            <div key={d.title} className="rounded-2xl border border-leaf-800 bg-leaf-900/50 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-leaf-500 text-white">
                <d.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{d.title}</h3>
              <p className="mt-2 text-sm text-leaf-200/70">{d.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/ai-assistant" variant="gold" size="lg">
            Try the AI Assistant <ArrowRight className="h-5 w-5" />
          </ButtonLink>
        </div>
      </Section>

      {/* PRODUCTS PREVIEW */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Products & Solutions"
            title="Vedic inputs for every stage"
            titleMr="प्रत्येक टप्प्यासाठी वैदिक उत्पादने"
          />
          <ButtonLink href="/products" variant="outline">
            View all products <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {productCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className="group rounded-2xl border border-leaf-100 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-4xl">{cat.emoji}</span>
              <h3 className="mt-4 text-lg font-bold text-leaf-900">{cat.name}</h3>
              <p className="font-deva text-sm text-earth-600">{cat.nameMr}</p>
              <p className="mt-2 text-sm text-leaf-900/60">{cat.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-leaf-600">
                Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* SUCCESS STORY HIGHLIGHT */}
      <Section className="bg-earth-50">
        <SectionHeading
          center
          eyebrow="Farmer Success Stories"
          title="Real farmers. Real results."
          titleMr="खरे शेतकरी. खरे निकाल."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {successStories.map((story) => (
            <div key={story.slug} className="flex flex-col rounded-2xl border border-earth-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-earth-100 text-2xl">
                  {story.emoji}
                </span>
                <div>
                  <p className="font-bold text-leaf-900">{story.farmer}</p>
                  <p className="text-xs text-leaf-900/60">{story.location} · {story.crop}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-center text-sm">
                <div className="rounded-xl bg-red-50 p-3">
                  <p className="text-xs font-medium text-red-700/70">Before</p>
                  <p className="font-bold text-red-700">{story.before.yield}</p>
                </div>
                <div className="rounded-xl bg-leaf-50 p-3">
                  <p className="text-xs font-medium text-leaf-700/70">After</p>
                  <p className="font-bold text-leaf-700">{story.after.yield}</p>
                </div>
              </div>
              <p className="font-deva mt-4 flex-1 text-sm italic text-leaf-900/70">
                <Quote className="mb-1 inline h-4 w-4 text-gold-500" /> {story.quote}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <ButtonLink href="/success-stories" variant="secondary">
            See all stories <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="overflow-hidden rounded-4xl bg-gradient-to-br from-leaf-600 to-leaf-800 px-8 py-14 text-center text-white sm:px-16">
          <h2 className="text-3xl font-extrabold sm:text-4xl text-balance">
            Ready to transform your farm?
          </h2>
          <p className="font-deva mx-auto mt-3 max-w-2xl text-leaf-50/90">
            तज्ज्ञांशी थेट बोला, शेताला भेट मागवा किंवा एआय सहाय्यकाला प्रश्न विचारा.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={whatsappLink()} external variant="gold" size="lg">
              <Phone className="h-5 w-5" /> Talk to Ram Sir
            </ButtonLink>
            <ButtonLink href="/dealers" variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10">
              Become a Dealer
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
