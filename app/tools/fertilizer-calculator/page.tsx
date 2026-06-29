"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Sprout } from "lucide-react";
import { Container } from "@/components/ui/section";
import { products } from "@/lib/data";

const sprayables = products.filter((p) => p.dosagePerLitre > 0);

export default function FertilizerCalculatorPage() {
  const [productSlug, setProductSlug] = useState(sprayables[0].slug);
  const [litres, setLitres] = useState(200);

  const product = sprayables.find((p) => p.slug === productSlug)!;
  const total = litres * product.dosagePerLitre;
  const display =
    product.dosageUnit === "ml" && total >= 1000
      ? `${(total / 1000).toFixed(2)} L`
      : `${total} ${product.dosageUnit}`;

  return (
    <Container className="py-10">
      <div className="mx-auto max-w-2xl">
        <Link href="/tools" className="inline-flex items-center gap-1 text-sm font-medium text-leaf-600 hover:underline">
          <ChevronLeft className="h-4 w-4" /> All tools
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-earth-100 text-earth-600">
            <Sprout className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold text-leaf-950">Fertilizer / Dosage Calculator</h1>
            <p className="font-deva text-earth-600">योग्य डोस मोजा</p>
          </div>
        </div>

        <div className="mt-8 space-y-5 rounded-3xl border border-leaf-100 bg-white p-7">
          <div>
            <label className="block text-sm font-medium text-leaf-900">Product</label>
            <select
              value={productSlug}
              onChange={(e) => setProductSlug(e.target.value)}
              className="mt-1 w-full rounded-xl border border-leaf-200 px-4 py-2.5 focus:border-leaf-500 focus:outline-none"
            >
              {sprayables.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.dosagePerLitre} {p.dosageUnit}/L)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-leaf-900">Total water (litres)</label>
            <input
              type="number"
              min={1}
              value={litres}
              onChange={(e) => setLitres(Math.max(0, Number(e.target.value)))}
              className="mt-1 w-full rounded-xl border border-leaf-200 px-4 py-2.5 focus:border-leaf-500 focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {[15, 100, 200, 500, 1000].map((v) => (
                <button
                  key={v}
                  onClick={() => setLitres(v)}
                  className="rounded-full border border-leaf-200 px-3 py-1 text-xs font-medium text-leaf-800 hover:border-leaf-400"
                >
                  {v} L
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl bg-leaf-600 p-8 text-center text-white">
          <p className="text-sm uppercase tracking-wide text-leaf-100">Quantity required</p>
          <p className="mt-1 text-4xl font-extrabold">{display}</p>
          <p className="mt-2 text-sm text-leaf-100">{product.usage}</p>
        </div>
      </div>
    </Container>
  );
}
