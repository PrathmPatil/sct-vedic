"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, CalendarDays } from "lucide-react";
import { Container } from "@/components/ui/section";
import { crops } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function CropCalendarPage() {
  const [slug, setSlug] = useState(crops[0].slug);
  const crop = crops.find((c) => c.slug === slug)!;

  return (
    <Container className="py-10">
      <div className="mx-auto max-w-3xl">
        <Link href="/tools" className="inline-flex items-center gap-1 text-sm font-medium text-leaf-600 hover:underline">
          <ChevronLeft className="h-4 w-4" /> All tools
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-100 text-gold-600">
            <CalendarDays className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold text-leaf-950">Crop Calendar</h1>
            <p className="font-deva text-earth-600">महिन्यानुसार पीक मार्गदर्शन</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {crops.map((c) => (
            <button
              key={c.slug}
              onClick={() => setSlug(c.slug)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                slug === c.slug
                  ? "border-leaf-600 bg-leaf-600 text-white"
                  : "border-leaf-200 bg-white text-leaf-800 hover:border-leaf-400"
              )}
            >
              {c.emoji} {c.name}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          {crop.calendar.map((c, i) => (
            <div key={c.month} className="flex items-center gap-5 rounded-2xl border border-leaf-100 bg-white p-5">
              <span className="flex h-14 w-20 shrink-0 flex-col items-center justify-center rounded-xl bg-leaf-50 text-leaf-700">
                <span className="text-xs uppercase">Step {i + 1}</span>
                <span className="font-bold">{c.month}</span>
              </span>
              <p className="text-leaf-900/80">{c.activity}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-leaf-900/50">
          Tip: timings vary by region & variety. For a calendar tailored to your farm, ask Ram Sir on WhatsApp.
        </p>
      </div>
    </Container>
  );
}
