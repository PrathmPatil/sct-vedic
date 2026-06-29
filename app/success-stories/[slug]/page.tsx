import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, MapPin, Quote } from "lucide-react";
import { Section, Badge } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { successStories } from "@/lib/data";
import { whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return successStories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = successStories.find((x) => x.slug === slug);
  return {
    title: s ? `${s.farmer} — Success Story` : "Success Story",
    description: s?.quote,
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = successStories.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <Section>
      <Link href="/success-stories" className="inline-flex items-center gap-1 text-sm font-medium text-leaf-600 hover:underline">
        <ChevronLeft className="h-4 w-4" /> All stories
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div>
          <Badge>{s.emoji} {s.crop}</Badge>
          <h1 className="mt-3 text-3xl font-extrabold text-leaf-950 sm:text-4xl">{s.farmer}</h1>
          <p className="inline-flex items-center gap-1 text-leaf-900/60">
            <MapPin className="h-4 w-4" /> {s.location}
          </p>
          <blockquote className="font-deva mt-6 rounded-2xl bg-leaf-50 p-6 text-lg italic text-leaf-900">
            <Quote className="mb-2 h-6 w-6 text-gold-500" />
            {s.quote}
          </blockquote>
        </div>
        <YouTubeEmbed id={s.videoId} title={`${s.farmer} interview`} />
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <div className="rounded-3xl border border-red-100 bg-red-50 p-7">
          <h2 className="text-xl font-bold text-red-700">Before SCT Vedic</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <Row k="Production" v={s.before.yield} />
            <Row k="Soil condition" v={s.before.soil} />
            <Row k="Input cost" v={s.before.cost} />
          </dl>
        </div>
        <div className="rounded-3xl border border-leaf-200 bg-leaf-50 p-7">
          <h2 className="text-xl font-bold text-leaf-700">After SCT Vedic</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <Row k="Production" v={s.after.yield} highlight />
            <Row k="Soil condition" v={s.after.soil} highlight />
            <Row k="Input cost" v={s.after.cost} highlight />
          </dl>
        </div>
      </div>

      <div className="mt-12 rounded-3xl bg-leaf-950 p-8 text-center text-white">
        <h2 className="text-2xl font-bold">Want results like {s.farmer.split(" ")[0]}?</h2>
        <p className="font-deva mt-2 text-leaf-100">आजच आमच्या तज्ज्ञांशी बोला</p>
        <ButtonLink href={whatsappLink()} external variant="gold" size="lg" className="mt-6">
          Talk to Ram Sir
        </ButtonLink>
      </div>
    </Section>
  );
}

function Row({ k, v, highlight }: { k: string; v: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-leaf-900/60">{k}</dt>
      <dd className={highlight ? "font-bold text-leaf-700" : "font-bold text-red-700"}>{v}</dd>
    </div>
  );
}
