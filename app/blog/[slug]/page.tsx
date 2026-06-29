import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Clock, Calendar } from "lucide-react";
import { Section, Badge } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { blogPosts } from "@/lib/data";
import { whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = blogPosts.find((x) => x.slug === slug);
  return { title: p?.title ?? "Article", description: p?.excerpt };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((x) => x.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-medium text-leaf-600 hover:underline">
          <ChevronLeft className="h-4 w-4" /> All articles
        </Link>

        <div className="mt-6 flex flex-wrap gap-2">
          <Badge>{post.category}</Badge>
          {post.crop !== "All" && <Badge className="bg-earth-100 text-earth-700">{post.crop}</Badge>}
        </div>
        <h1 className="mt-4 text-3xl font-extrabold text-leaf-950 sm:text-4xl text-balance">{post.title}</h1>
        <p className="font-deva mt-2 text-lg font-semibold text-earth-700">{post.titleMr}</p>
        <div className="mt-3 flex items-center gap-4 text-sm text-leaf-900/50">
          <span className="inline-flex items-center gap-1"><Calendar className="h-4 w-4" /> {post.date}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" /> {post.readMins} min read</span>
        </div>

        <div className="my-8 flex h-48 items-center justify-center rounded-3xl bg-leaf-50 text-7xl">
          {post.emoji}
        </div>

        <article className="space-y-5 text-lg leading-relaxed text-leaf-900/80">
          {post.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </article>

        <div className="mt-10 rounded-2xl bg-leaf-50 p-6 text-center">
          <p className="font-deva text-leaf-900">अधिक मार्गदर्शनासाठी आमच्या तज्ज्ञांशी बोला</p>
          <ButtonLink href={whatsappLink()} external variant="whatsapp" className="mt-4">
            Ask Ram Sir on WhatsApp
          </ButtonLink>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-5xl">
        <h2 className="text-xl font-bold text-leaf-900">Related Articles</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {related.map((r) => (
            <Link key={r.slug} href={`/blog/${r.slug}`} className="rounded-2xl border border-leaf-100 bg-white p-5 hover:shadow-lg">
              <span className="text-3xl">{r.emoji}</span>
              <h3 className="mt-2 font-semibold text-leaf-900">{r.title}</h3>
              <p className="mt-1 text-sm text-leaf-900/60">{r.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
