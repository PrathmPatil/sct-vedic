import type { Metadata } from "next";
import Link from "next/link";
import { MessageSquare, Eye, Plus, Users, ImageIcon, Paperclip, ArrowRight } from "lucide-react";
import { Section, SectionHeading, Badge } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { forumThreads, forumCategories } from "@/lib/data";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Farmer Community Forum",
  description: "Ask questions, share photos and discuss farming problems with fellow farmers.",
};

export default function CommunityPage() {
  return (
    <>
      <Section className="bg-gradient-to-b from-leaf-50 to-background pb-8 bg-field">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Farmer Community"
            title="Ask. Share. Grow together."
            titleMr="विचारा. शेअर करा. एकत्र वाढा."
            description="A discussion forum where farmers help each other with real problems and real experience."
          />
          <ButtonLink href={whatsappLink("मला कम्युनिटी फोरमवर प्रश्न विचारायचा आहे.")} external variant="primary">
            <Plus className="h-4 w-4" /> Start a discussion
          </ButtonLink>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Badge className="bg-leaf-600 text-white"><Users className="h-3.5 w-3.5" /> All Topics</Badge>
          {forumCategories.map((c) => (
            <Badge key={c} className="bg-white text-leaf-800">{c}</Badge>
          ))}
        </div>
      </Section>

      <Section className="pt-4">
        <div className="overflow-hidden rounded-2xl border border-leaf-100">
          {forumThreads.map((t, i) => {
            const photoCount = t.messages.reduce((n, m) => n + (m.photos?.length ?? 0), 0);
            const fileCount = t.messages.reduce((n, m) => n + (m.files?.length ?? 0), 0);
            return (
              <Link
                href={`/community/${t.slug}`}
                key={t.slug}
                className={`group flex flex-wrap items-center gap-4 px-6 py-5 transition-colors hover:bg-leaf-50 ${i % 2 ? "bg-leaf-50/50" : "bg-white"}`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf-100 font-bold text-leaf-700">
                  {t.author.charAt(0)}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-deva font-semibold text-leaf-900 group-hover:text-leaf-700">{t.title}</h2>
                  <p className="text-sm text-leaf-900/60">{t.excerpt}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-leaf-900/50">
                    <span className="rounded-full bg-leaf-100 px-2 py-0.5 font-medium text-leaf-700">{t.category}</span>
                    <span>by {t.author}</span>
                    <span>· {t.lastActive}</span>
                    {photoCount > 0 && (
                      <span className="inline-flex items-center gap-1"><ImageIcon className="h-3.5 w-3.5" /> {photoCount}</span>
                    )}
                    {fileCount > 0 && (
                      <span className="inline-flex items-center gap-1"><Paperclip className="h-3.5 w-3.5" /> {fileCount}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-leaf-900/60">
                  <span className="inline-flex items-center gap-1"><MessageSquare className="h-4 w-4" /> {t.replies}</span>
                  <span className="inline-flex items-center gap-1"><Eye className="h-4 w-4" /> {t.views}</span>
                  <ArrowRight className="h-4 w-4 text-leaf-400 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
        <p className="mt-6 text-center text-sm text-leaf-900/50">
          Open any discussion to read previous messages, view shared photos and download attached files.
        </p>
      </Section>
    </>
  );
}
