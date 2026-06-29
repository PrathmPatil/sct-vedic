import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Section, Badge } from "@/components/ui/section";
import { ThreadView } from "@/components/thread-view";
import { forumThreads, getThread } from "@/lib/data";

export function generateStaticParams() {
  return forumThreads.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = getThread(slug);
  return { title: t ? t.title : "Discussion", description: t?.excerpt };
}

export default async function ThreadPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const thread = getThread(slug);
  if (!thread) notFound();

  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <Link href="/community" className="inline-flex items-center gap-1 text-sm font-medium text-leaf-600 hover:underline">
          <ChevronLeft className="h-4 w-4" /> Back to community
        </Link>

        <div className="mt-5">
          <Badge>{thread.category}</Badge>
          <h1 className="font-deva mt-3 text-2xl font-extrabold text-leaf-950 sm:text-3xl text-balance">
            {thread.title}
          </h1>
          <p className="mt-1 text-sm text-leaf-900/50">
            Started by {thread.author} · {thread.lastActive}
          </p>
        </div>

        <ThreadView slug={thread.slug} initialMessages={thread.messages} />
      </div>
    </Section>
  );
}
