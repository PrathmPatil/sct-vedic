"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import type { Product } from "@/lib/data";

export function DosageCalculator({ product }: { product: Product }) {
  const [litres, setLitres] = useState(100);

  if (product.dosagePerLitre <= 0) {
    return (
      <div className="rounded-2xl border border-leaf-100 bg-leaf-50 p-6">
        <p className="text-sm text-leaf-900/70">
          This product is applied as a basal/granular dose. {product.usage}
        </p>
      </div>
    );
  }

  const total = litres * product.dosagePerLitre;
  const display =
    product.dosageUnit === "ml" && total >= 1000
      ? `${(total / 1000).toFixed(2)} L`
      : `${total} ${product.dosageUnit}`;

  return (
    <div className="rounded-2xl border border-leaf-100 bg-white p-6">
      <div className="flex items-center gap-2">
        <Calculator className="h-5 w-5 text-leaf-600" />
        <h3 className="font-bold text-leaf-900">Dosage Calculator</h3>
      </div>
      <p className="mt-1 text-sm text-leaf-900/60">
        Recommended dose: {product.dosagePerLitre} {product.dosageUnit} per litre of water.
      </p>

      <label className="mt-4 block text-sm font-medium text-leaf-900">
        Spray tank size (litres)
      </label>
      <input
        type="number"
        min={1}
        value={litres}
        onChange={(e) => setLitres(Math.max(0, Number(e.target.value)))}
        className="mt-1 w-full rounded-xl border border-leaf-200 px-4 py-2.5 text-leaf-900 focus:border-leaf-500 focus:outline-none"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {[15, 100, 200, 500].map((v) => (
          <button
            key={v}
            onClick={() => setLitres(v)}
            className="rounded-full border border-leaf-200 px-3 py-1 text-xs font-medium text-leaf-800 hover:border-leaf-400"
          >
            {v} L
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-leaf-600 p-4 text-center text-white">
        <p className="text-xs uppercase tracking-wide text-leaf-100">Quantity needed</p>
        <p className="text-3xl font-extrabold">{display}</p>
      </div>
    </div>
  );
}
