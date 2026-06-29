"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Calculator, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/section";
import { formatINR } from "@/lib/utils";

/** Rough per-acre benchmarks for estimation (yield in tons, price ₹/ton, cost ₹/acre). */
const cropData: Record<string, { yieldPerAcre: number; pricePerTon: number; costPerAcre: number; label: string }> = {
  pomegranate: { yieldPerAcre: 12, pricePerTon: 80000, costPerAcre: 180000, label: "Pomegranate / डाळिंब" },
  grapes: { yieldPerAcre: 14, pricePerTon: 60000, costPerAcre: 220000, label: "Grapes / द्राक्ष" },
  sugarcane: { yieldPerAcre: 55, pricePerTon: 3100, costPerAcre: 90000, label: "Sugarcane / ऊस" },
  tomato: { yieldPerAcre: 30, pricePerTon: 20000, costPerAcre: 120000, label: "Tomato / टोमॅटो" },
  onion: { yieldPerAcre: 25, pricePerTon: 18000, costPerAcre: 80000, label: "Onion / कांदा" },
};

export default function YieldCalculatorPage() {
  const [crop, setCrop] = useState("pomegranate");
  const [acres, setAcres] = useState(1);

  const d = cropData[crop];
  const expectedYield = d.yieldPerAcre * acres;
  const revenue = expectedYield * d.pricePerTon;
  const investment = d.costPerAcre * acres;
  const profit = revenue - investment;

  return (
    <Container className="py-10">
      <div className="mx-auto max-w-2xl">
        <Link href="/tools" className="inline-flex items-center gap-1 text-sm font-medium text-leaf-600 hover:underline">
          <ChevronLeft className="h-4 w-4" /> All tools
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf-100 text-leaf-600">
            <Calculator className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold text-leaf-950">Yield Calculator</h1>
            <p className="font-deva text-earth-600">उत्पादन व नफा अंदाज</p>
          </div>
        </div>

        <div className="mt-8 space-y-5 rounded-3xl border border-leaf-100 bg-white p-7">
          <div>
            <label className="block text-sm font-medium text-leaf-900">Crop</label>
            <select
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="mt-1 w-full rounded-xl border border-leaf-200 px-4 py-2.5 focus:border-leaf-500 focus:outline-none"
            >
              {Object.entries(cropData).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-leaf-900">Area (acres)</label>
            <input
              type="number"
              min={0}
              step={0.5}
              value={acres}
              onChange={(e) => setAcres(Math.max(0, Number(e.target.value)))}
              className="mt-1 w-full rounded-xl border border-leaf-200 px-4 py-2.5 focus:border-leaf-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <ResultCard label="Expected Yield" value={`${expectedYield.toFixed(1)} tons`} />
          <ResultCard label="Estimated Revenue" value={formatINR(revenue)} />
          <ResultCard label="Estimated Investment" value={formatINR(investment)} />
          <ResultCard label="Estimated Profit" value={formatINR(profit)} highlight />
        </div>

        <div className="mt-6 flex items-start gap-2 rounded-2xl bg-gold-50 p-4 text-sm text-gold-800">
          <TrendingUp className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            These are indicative estimates based on average benchmarks. Actual results depend on
            variety, management and market price. With SCT Vedic protocols, many farmers reduce
            cost and improve yield.
          </p>
        </div>
      </div>
    </Container>
  );
}

function ResultCard({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 ${highlight ? "border-leaf-600 bg-leaf-600 text-white" : "border-leaf-100 bg-white"}`}>
      <p className={`text-xs uppercase tracking-wide ${highlight ? "text-leaf-100" : "text-leaf-900/50"}`}>{label}</p>
      <p className={`mt-1 text-2xl font-extrabold ${highlight ? "text-white" : "text-leaf-800"}`}>{value}</p>
    </div>
  );
}
