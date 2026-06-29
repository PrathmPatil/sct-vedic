"use client";

import { useMemo, useState } from "react";
import { Search, Video } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { videos, videoCategories } from "@/lib/data";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function VideoLibraryPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return videos.filter((v) => {
      const matchCat = category === "All" || v.category === category;
      const matchQuery =
        !query ||
        v.title.toLowerCase().includes(query.toLowerCase()) ||
        v.titleMr.includes(query);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <>
      <div className="bg-gradient-to-b from-leaf-50 to-background bg-field">
        <Container className="py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Video Library"
              title="Learn directly from YouTube"
              titleMr="यूट्यूबवरून थेट शिका"
              description={`${site.youtube.videos} educational videos · ${site.youtube.views} views · ${site.youtube.subscribers} subscribers`}
            />
            <ButtonLink href={site.youtube.url} external variant="gold">
              <Video className="h-5 w-5" /> Subscribe
            </ButtonLink>
          </div>

          {/* search */}
          <div className="mt-8 flex items-center gap-2 rounded-full border border-leaf-200 bg-white px-4 py-2">
            <Search className="h-5 w-5 text-leaf-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search videos / व्हिडिओ शोधा..."
              className="font-deva w-full bg-transparent text-sm focus:outline-none"
            />
          </div>

          {/* categories */}
          <div className="mt-4 flex flex-wrap gap-2">
            {videoCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                  category === c
                    ? "border-leaf-600 bg-leaf-600 text-white"
                    : "border-leaf-200 bg-white text-leaf-800 hover:border-leaf-400"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-12">
        {filtered.length === 0 ? (
          <p className="py-20 text-center text-leaf-900/60">No videos found. Try another search.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((v, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-leaf-100 bg-white">
                <YouTubeEmbed id={v.id} title={v.title} />
                <div className="p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-leaf-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-leaf-700">
                      {v.category}
                    </span>
                    {v.short && (
                      <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-red-700">
                        Short
                      </span>
                    )}
                  </div>
                  <p className="font-deva mt-2 font-semibold text-leaf-900">{v.titleMr}</p>
                  <p className="mt-1 text-sm text-earth-600">{v.title}</p>
                  <p className="mt-1 text-xs text-leaf-900/50">{v.views} views</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
