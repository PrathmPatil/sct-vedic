import type { Metadata } from "next";
import { CheckCircle2, Target, Eye, Sprout, Award } from "lucide-react";
import { Section, SectionHeading, Badge } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { site, stats, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "About SCT Vedic",
  description: `The story of ${site.founder} and SCT Vedic Agriculture since ${site.since}.`,
};

const journey = [
  { year: "2011", title: "The beginning", desc: "Ram Sir starts educating farmers on natural & vedic agriculture." },
  { year: "2015", title: "First products", desc: "Launch of vedic soil and crop solutions for Maharashtra farmers." },
  { year: "2019", title: "YouTube revolution", desc: "Educational videos reach lakhs of farmers across India." },
  { year: "2023", title: "277K+ community", desc: "A trusted community with 83M+ views and thousands of success stories." },
  { year: "2026", title: "Digital platform", desc: "Launching a complete digital agriculture ecosystem." },
];

const achievements = [
  "277K+ YouTube subscribers educated",
  "7000+ free educational videos",
  "50,000+ farmers benefited",
  "Residue-free produce protocols",
  "Pan-Maharashtra dealer network",
];

export default function AboutPage() {
  return (
    <>
      <Section className="bg-gradient-to-b from-leaf-50 to-background bg-field">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Badge>
              <Sprout className="h-3.5 w-3.5" /> Our Story · Since {site.since}
            </Badge>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-leaf-950 sm:text-5xl text-balance">
              Bringing the vedic green revolution to farmers
            </h1>
            <p className="font-deva mt-3 text-lg font-semibold text-earth-700">{site.tagline}</p>
            <p className="mt-5 text-leaf-900/70">
              SCT Vedic was founded by <strong>{site.founder}</strong> with a simple belief — that
              farmers can be prosperous and the soil can be healthy at the same time. By combining
              ancient Ayurvedic wisdom with modern agricultural science, we help farmers reduce
              chemical dependency while improving yield and profitability.
            </p>
          </div>
          <div className="rounded-4xl border border-leaf-100 bg-white p-3 shadow-xl">
            <YouTubeEmbed id="JxZMz_q5skQ" title="Founder Message — Ram Sir" />
            <p className="px-3 py-3 text-sm font-semibold text-leaf-900">
              Founder Message — {site.founder}
            </p>
          </div>
        </div>
      </Section>

      {/* Mission / Vision */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-leaf-100 bg-white p-8 shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-leaf-100 text-leaf-600">
              <Target className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-2xl font-bold text-leaf-900">Our Mission</h2>
            <p className="mt-3 text-leaf-900/70">{site.mission}</p>
          </div>
          <div className="rounded-2xl border border-leaf-100 bg-white p-8 shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
              <Eye className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-2xl font-bold text-leaf-900">Our Vision</h2>
            <p className="font-deva mt-3 text-leaf-900/70">
              {site.tagline} — प्रत्येक शेतकरी आर्थिकदृष्ट्या सक्षम व्हावा आणि जमीन सुपीक राहावी हे आमचे ध्येय आहे.
            </p>
          </div>
        </div>
      </Section>

      {/* Why SCT started */}
      <Section className="bg-earth-50">
        <SectionHeading
          center
          eyebrow="Why we started"
          title="The problem with chemical farming"
          description="Years of heavy chemical use left soils lifeless, costs rising and farmers struggling. SCT Vedic was born to change that."
        />
        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
          {achievements.map((a) => (
            <div key={a} className="flex items-start gap-3 rounded-xl border border-earth-200 bg-white p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf-600" />
              <span className="text-sm font-medium text-leaf-900">{a}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Journey timeline */}
      <Section>
        <SectionHeading center eyebrow="Our Journey" title={`From ${site.since} to today`} />
        <div className="mx-auto mt-12 max-w-3xl">
          {journey.map((j, i) => (
            <div key={j.year} className="relative flex gap-6 pb-10 last:pb-0">
              <div className="flex flex-col items-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-leaf-600 text-sm font-bold text-white">
                  {j.year}
                </span>
                {i < journey.length - 1 && <span className="mt-1 w-px flex-1 bg-leaf-200" />}
              </div>
              <div className="pt-2">
                <h3 className="text-lg font-bold text-leaf-900">{j.title}</h3>
                <p className="mt-1 text-sm text-leaf-900/70">{j.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Stats + CTA */}
      <Section className="bg-leaf-950 text-leaf-50">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.labelEn} className="text-center">
              <p className="text-3xl font-extrabold text-gold-300 sm:text-4xl">{s.value}</p>
              <p className="font-deva mt-1 text-sm text-leaf-100">{s.labelMr}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <Award className="h-10 w-10 text-gold-300" />
          <h2 className="text-2xl font-bold">Join the vedic farming movement</h2>
          <ButtonLink href={whatsappLink()} external variant="gold" size="lg">
            Talk to {site.founder}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
