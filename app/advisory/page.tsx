import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Video, FileText } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { crops } from "@/lib/data";

export const metadata: Metadata = {
  title: "Crop Advisory Center",
  description: "Crop-wise diseases, fertilizer schedules, seasonal guidance, videos and PDF guides.",
};

export default function AdvisoryPage() {
  return (
    <>
      <Section className="bg-gradient-to-b from-leaf-50 to-background pb-8 bg-field">
        <SectionHeading
          eyebrow="Crop Advisory Center"
          title="Expert guidance for every crop"
          titleMr="प्रत्येक पिकासाठी तज्ज्ञ मार्गदर्शन"
          description="Diseases, fertilizer schedules, flowering management, seasonal recommendations, videos and downloadable PDF guides — all in one place."
        />
      </Section>

      <Section className="pt-4">
        <div className="grid gap-6 sm:grid-cols-2">
          {crops.map((crop) => (
            <Link
              key={crop.slug}
              href={`/advisory/${crop.slug}`}
              className="group flex flex-col rounded-3xl border border-leaf-100 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-leaf-50 text-4xl">
                  {crop.emoji}
                </span>
                <div>
                  <h2 className="text-xl font-bold text-leaf-900">{crop.name}</h2>
                  <p className="font-deva text-earth-600">{crop.nameMr}</p>
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm text-leaf-900/70">{crop.summary}</p>
              <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-leaf-700">
                <span className="inline-flex items-center gap-1"><BookOpen className="h-4 w-4" /> {crop.diseases.length} disease guides</span>
                <span className="inline-flex items-center gap-1"><Video className="h-4 w-4" /> {crop.videos.length} videos</span>
                <span className="inline-flex items-center gap-1"><FileText className="h-4 w-4" /> PDF guide</span>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-leaf-600">
                Open advisory <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
