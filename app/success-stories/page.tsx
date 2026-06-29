import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, TrendingUp } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { successStories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Farmer Success Stories",
  description: "Real before-and-after results from farmers using SCT Vedic technology.",
};

export default function SuccessStoriesPage() {
  return (
    <>
      <Section className="bg-gradient-to-b from-leaf-50 to-background pb-8 bg-field">
        <SectionHeading
          eyebrow="Farmer Success Stories"
          title="Real farmers. Real results."
          titleMr="खरे शेतकरी. खरे निकाल."
          description="See how farmers across Maharashtra increased yield, improved soil and reduced cost with vedic technology."
        />
      </Section>

      <Section className="pt-4">
        <div className="grid gap-8">
          {successStories.map((s, idx) => (
            <Link
              key={s.slug}
              href={`/success-stories/${s.slug}`}
              className="group grid gap-6 overflow-hidden rounded-3xl border border-leaf-100 bg-white p-6 transition-all hover:shadow-xl lg:grid-cols-3"
            >
              <div className="flex flex-col justify-center">
                <span className="text-5xl">{s.emoji}</span>
                <h2 className="mt-3 text-2xl font-bold text-leaf-900">{s.farmer}</h2>
                <p className="inline-flex items-center gap-1 text-sm text-leaf-900/60">
                  <MapPin className="h-4 w-4" /> {s.location} · {s.crop}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-leaf-600">
                  Read full story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>

              <div className="lg:col-span-2">
                <div className="grid gap-4 sm:grid-cols-2">
                  <ResultCard label="Before" tone="red" data={s.before} />
                  <ResultCard label="After" tone="green" data={s.after} />
                </div>
                <p className="font-deva mt-4 text-sm italic text-leaf-900/70">“{s.quote}”</p>
                {idx === 0 && (
                  <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-gold-100 px-3 py-1 text-xs font-bold text-gold-700">
                    <TrendingUp className="h-3.5 w-3.5" /> Featured · ~75% yield increase
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}

function ResultCard({
  label,
  tone,
  data,
}: {
  label: string;
  tone: "red" | "green";
  data: { yield: string; soil: string; cost: string };
}) {
  const toneClass = tone === "red" ? "border-red-100 bg-red-50" : "border-leaf-100 bg-leaf-50";
  const textClass = tone === "red" ? "text-red-700" : "text-leaf-700";
  return (
    <div className={`rounded-2xl border p-5 ${toneClass}`}>
      <p className={`text-xs font-bold uppercase tracking-wide ${textClass}`}>{label}</p>
      <dl className="mt-3 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-leaf-900/60">Yield</dt>
          <dd className={`font-bold ${textClass}`}>{data.yield}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-leaf-900/60">Soil</dt>
          <dd className="font-medium text-leaf-900">{data.soil}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-leaf-900/60">Cost</dt>
          <dd className="font-medium text-leaf-900">{data.cost}</dd>
        </div>
      </dl>
    </div>
  );
}
