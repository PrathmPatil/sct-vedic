import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronLeft,
  AlertTriangle,
  CalendarDays,
  FileDown,
  Stethoscope,
  ListChecks,
  MessageCircle,
} from "lucide-react";
import { Section, Badge } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { crops } from "@/lib/data";
import { whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return crops.map((c) => ({ crop: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ crop: string }>;
}): Promise<Metadata> {
  const { crop } = await params;
  const data = crops.find((c) => c.slug === crop);
  return {
    title: data ? `${data.name} Advisory` : "Advisory",
    description: data?.summary,
  };
}

export default async function CropAdvisoryPage({
  params,
}: {
  params: Promise<{ crop: string }>;
}) {
  const { crop } = await params;
  const data = crops.find((c) => c.slug === crop);
  if (!data) notFound();

  return (
    <Section>
      <Link href="/advisory" className="inline-flex items-center gap-1 text-sm font-medium text-leaf-600 hover:underline">
        <ChevronLeft className="h-4 w-4" /> All crops
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-leaf-50 text-5xl">
          {data.emoji}
        </span>
        <div>
          <h1 className="text-3xl font-extrabold text-leaf-950 sm:text-4xl">{data.name} Advisory</h1>
          <p className="font-deva text-lg font-semibold text-earth-700">{data.nameMr}</p>
        </div>
      </div>
      <p className="mt-4 max-w-3xl text-leaf-900/70">{data.summary}</p>

      {/* Diseases */}
      <div className="mt-12">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-leaf-900">
          <Stethoscope className="h-6 w-6 text-leaf-600" /> Diseases & Solutions
        </h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {data.diseases.map((d) => (
            <div key={d.name} className="rounded-2xl border border-leaf-100 bg-white p-5">
              <Badge className="bg-red-50 text-red-700">
                <AlertTriangle className="h-3.5 w-3.5" /> {d.name}
              </Badge>
              <p className="mt-3 text-sm text-leaf-900/70">
                <strong className="text-leaf-900">Symptom:</strong> {d.symptom}
              </p>
              <p className="mt-2 text-sm text-leaf-900/70">
                <strong className="text-leaf-900">Solution:</strong> {d.solution}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule */}
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold text-leaf-900">
            <ListChecks className="h-6 w-6 text-leaf-600" /> Fertilizer & Management Schedule
          </h2>
          <div className="mt-5 space-y-3">
            {data.schedule.map((s, i) => (
              <div key={i} className="flex gap-4 rounded-2xl border border-leaf-100 bg-white p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-leaf-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-leaf-900">{s.stage}</p>
                  <p className="text-sm text-leaf-900/70">{s.action}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold text-leaf-900">
            <CalendarDays className="h-6 w-6 text-leaf-600" /> Seasonal Calendar
          </h2>
          <div className="mt-5 overflow-hidden rounded-2xl border border-leaf-100">
            {data.calendar.map((c, i) => (
              <div
                key={c.month}
                className={`flex items-center justify-between px-5 py-3 ${i % 2 ? "bg-leaf-50" : "bg-white"}`}
              >
                <span className="font-semibold text-leaf-900">{c.month}</span>
                <span className="text-sm text-leaf-900/70">{c.activity}</span>
              </div>
            ))}
          </div>
          <ButtonLink href="#" variant="outline" className="mt-4">
            <FileDown className="h-4 w-4" /> Download PDF Guide
          </ButtonLink>
        </div>
      </div>

      {/* Videos */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-leaf-900">Related Videos</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.videos.map((v, i) => (
            <YouTubeEmbed key={i} id={v} title={`${data.name} video ${i + 1}`} />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 rounded-3xl bg-leaf-950 p-8 text-center text-white">
        <h2 className="text-2xl font-bold">Need crop-specific help?</h2>
        <p className="font-deva mt-2 text-leaf-100">तुमच्या {data.nameMr} पिकाबद्दल थेट तज्ज्ञांना विचारा</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href={whatsappLink(`माझ्या ${data.nameMr} पिकाबद्दल मला सल्ला हवा आहे.`)} external variant="whatsapp" size="lg">
            <MessageCircle className="h-5 w-5" /> Ask on WhatsApp
          </ButtonLink>
          <ButtonLink href="/ai-assistant" variant="gold" size="lg">
            Ask AI Assistant
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
