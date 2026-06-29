import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, Check, ShoppingCart, MessageCircle, ChevronLeft } from "lucide-react";
import { Section, Badge } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { DosageCalculator } from "@/components/dosage-calculator";
import { products, productCategories } from "@/lib/data";
import { whatsappLink } from "@/lib/site";
import { formatINR } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  return {
    title: product ? product.name : "Product",
    description: product?.tagline,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const category = productCategories.find((c) => c.id === product.category);

  return (
    <Section>
      <Link href="/products" className="inline-flex items-center gap-1 text-sm font-medium text-leaf-600 hover:underline">
        <ChevronLeft className="h-4 w-4" /> Back to products
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {/* image + buy */}
        <div>
          <div className="flex aspect-square items-center justify-center rounded-3xl bg-leaf-50 text-[8rem]">
            {product.image}
          </div>
        </div>

        <div>
          <Badge>{category?.emoji} {category?.name}</Badge>
          <h1 className="mt-3 text-3xl font-extrabold text-leaf-950 sm:text-4xl">{product.name}</h1>
          <p className="font-deva mt-1 text-lg font-semibold text-earth-700">{product.nameMr}</p>
          <p className="mt-2 text-leaf-900/70">{product.tagline}</p>

          <div className="mt-4 flex items-center gap-2">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={i < Math.round(product.rating) ? "h-4 w-4 fill-gold-400 text-gold-400" : "h-4 w-4 text-leaf-200"}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-leaf-900">{product.rating}</span>
            <span className="text-sm text-leaf-900/50">· {product.reviews.toLocaleString("en-IN")} reviews</span>
          </div>

          <p className="mt-6 text-3xl font-extrabold text-leaf-700">
            {formatINR(product.price)}
            <span className="text-base font-medium text-leaf-900/50"> / {product.unit}</span>
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink
              href={whatsappLink(`मला ${product.name} (${product.unit}) खरेदी करायचे आहे.`)}
              external
              variant="primary"
              size="lg"
            >
              <ShoppingCart className="h-5 w-5" /> Buy Now
            </ButtonLink>
            <ButtonLink
              href={whatsappLink(`मला ${product.name} बद्दल माहिती हवी आहे.`)}
              external
              variant="whatsapp"
              size="lg"
            >
              <MessageCircle className="h-5 w-5" /> Enquire
            </ButtonLink>
          </div>

          <p className="mt-6 leading-relaxed text-leaf-900/80">{product.description}</p>
        </div>
      </div>

      {/* benefits + calculator */}
      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-leaf-900">Benefits</h2>
          <ul className="mt-4 space-y-3">
            {product.benefits.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-100 text-leaf-600">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-leaf-900/80">{b}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 text-xl font-bold text-leaf-900">Usage Method</h2>
          <p className="mt-3 text-leaf-900/80">{product.usage}</p>
        </div>
        <DosageCalculator product={product} />
      </div>

      {/* FAQs */}
      <div className="mt-14">
        <h2 className="text-xl font-bold text-leaf-900">Frequently Asked Questions</h2>
        <div className="mt-4 space-y-3">
          {product.faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-leaf-100 bg-white p-5">
              <summary className="cursor-pointer list-none font-semibold text-leaf-900">
                {f.q}
              </summary>
              <p className="mt-2 text-sm text-leaf-900/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>

      {/* reviews */}
      <div className="mt-14">
        <h2 className="text-xl font-bold text-leaf-900">Farmer Reviews</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {product.farmerReviews.map((r, i) => (
            <div key={i} className="rounded-2xl border border-leaf-100 bg-white p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-leaf-900">{r.name}</p>
                  <p className="text-xs text-leaf-900/50">{r.location}</p>
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
              </div>
              <p className="font-deva mt-3 text-sm text-leaf-900/70">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
