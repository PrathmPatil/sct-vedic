"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/section";
import { blogPosts, blogFilters } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function BlogPage() {
  const [crop, setCrop] = useState("All");
  const [season, setSeason] = useState("All");

  const filtered = useMemo(
    () =>
      blogPosts.filter(
        (p) =>
          (crop === "All" || p.crop === crop || p.crop === "All") &&
          (season === "All" || p.season === season || p.season === "All")
      ),
    [crop, season]
  );

  return (
    <>
      <div className="bg-gradient-to-b from-leaf-50 to-background bg-field">
        <Container className="py-14">
          <SectionHeading
            eyebrow="Knowledge Center"
            title="Farming knowledge that works"
            titleMr="शेतीचे उपयुक्त ज्ञान"
            description="Practical articles on organic farming, soil health, crop diseases, water and natural farming."
          />
          <div className="mt-8 space-y-3">
            <FilterRow label="Crop" options={blogFilters.crops} value={crop} onChange={setCrop} />
            <FilterRow label="Season" options={blogFilters.seasons} value={season} onChange={setSeason} />
          </div>
        </Container>
      </div>

      <Container className="py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-leaf-100 bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-36 items-center justify-center bg-leaf-50 text-5xl">{p.emoji}</div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-leaf-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-leaf-700">{p.category}</span>
                  {p.crop !== "All" && (
                    <span className="rounded-full bg-earth-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-earth-700">{p.crop}</span>
                  )}
                </div>
                <h2 className="mt-3 font-bold text-leaf-900">{p.title}</h2>
                <p className="font-deva text-sm text-earth-600">{p.titleMr}</p>
                <p className="mt-2 flex-1 text-sm text-leaf-900/60">{p.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-leaf-900/50">
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {p.readMins} min read</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-leaf-600">Read <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-16 text-sm font-semibold text-leaf-900/60">{label}:</span>
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={cn(
            "rounded-full border px-3 py-1 text-sm transition-colors",
            value === o
              ? "border-leaf-600 bg-leaf-600 text-white"
              : "border-leaf-200 bg-white text-leaf-800 hover:border-leaf-400"
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
