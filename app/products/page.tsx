import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeading, Container } from "@/components/ui/section";
import { ProductCard } from "@/components/product-card";
import { products, productCategories, type ProductCategory } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Products & Solutions",
  description: "Vedic soil health, crop protection, growth enhancers and water management products.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active: ProductCategory | "all" =
    productCategories.some((c) => c.id === category)
      ? (category as ProductCategory)
      : "all";
  const filtered =
    active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <>
      <Section className="bg-gradient-to-b from-leaf-50 to-background pb-8 bg-field">
        <SectionHeading
          eyebrow="Products & Solutions"
          title="Vedic inputs for healthier farms"
          titleMr="निरोगी शेतीसाठी वैदिक उत्पादने"
          description="Every product is rooted in Ayurvedic science — safe for soil, crops, pollinators and the people who eat your produce."
        />
      </Section>

      <Container className="pb-16">
        {/* category pills */}
        <div className="flex flex-wrap gap-2">
          <CategoryPill href="/products" active={active === "all"} label="All Products" />
          {productCategories.map((c) => (
            <CategoryPill
              key={c.id}
              href={`/products?category=${c.id}`}
              active={active === c.id}
              label={`${c.emoji} ${c.name}`}
            />
          ))}
        </div>

        {active !== "all" && (
          <p className="mt-6 max-w-2xl text-sm text-leaf-900/70">
            {productCategories.find((c) => c.id === active)?.description}
          </p>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </Container>
    </>
  );
}

function CategoryPill({
  href,
  active,
  label,
}: {
  href: string;
  active: boolean;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        active
          ? "border-leaf-600 bg-leaf-600 text-white"
          : "border-leaf-200 bg-white text-leaf-800 hover:border-leaf-400"
      )}
    >
      {label}
    </Link>
  );
}
