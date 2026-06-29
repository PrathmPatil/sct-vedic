"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  FileSearch,
  Upload,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { Container } from "@/components/ui/section";
import { Button, ButtonLink } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

type Nutrient = { name: string; value: string; status: "Low" | "Optimal" | "High"; note: string };

const mockAnalysis: { ph: string; oc: string; nutrients: Nutrient[]; summary: string } = {
  ph: "8.1 (slightly alkaline)",
  oc: "0.42% (low organic carbon)",
  nutrients: [
    { name: "Nitrogen (N)", value: "180 kg/ha", status: "Low", note: "Add organic nitrogen sources & microbial inputs." },
    { name: "Phosphorus (P)", value: "22 kg/ha", status: "Optimal", note: "Maintain with vedic inputs." },
    { name: "Potassium (K)", value: "310 kg/ha", status: "High", note: "Reduce potassic fertilizers this season." },
    { name: "Organic Carbon", value: "0.42%", status: "Low", note: "Use Soil Charger Pro to rebuild soil biology." },
    { name: "Sulphur (S)", value: "8 ppm", status: "Low", note: "Consider sulphur supplementation." },
  ],
  summary:
    "Your soil is alkaline with low organic carbon. Priority: rebuild soil biology and add organic nitrogen. Reduce potassium inputs. A microbial + organic matter program will improve structure within one season.",
};

const statusColor: Record<Nutrient["status"], string> = {
  Low: "bg-red-50 text-red-700",
  Optimal: "bg-leaf-50 text-leaf-700",
  High: "bg-amber-50 text-amber-700",
};

export default function SoilReportPage() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "analysing" | "done">("idle");

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setStatus("analysing");
    setTimeout(() => setStatus("done"), 1800);
  }

  function reset() {
    setFileName(null);
    setStatus("idle");
  }

  return (
    <Container className="py-10">
      <div className="mx-auto max-w-2xl">
        <Link href="/tools" className="inline-flex items-center gap-1 text-sm font-medium text-leaf-600 hover:underline">
          <ChevronLeft className="h-4 w-4" /> All tools
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
            <FileSearch className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold text-leaf-950">Soil Health Report Analyzer</h1>
            <p className="font-deva text-earth-600">माती परीक्षण अहवाल विश्लेषण</p>
          </div>
        </div>

        {status === "idle" && (
          <label className="mt-8 flex cursor-pointer flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-leaf-300 bg-leaf-50/50 p-12 text-center transition-colors hover:bg-leaf-50">
            <Upload className="h-10 w-10 text-leaf-500" />
            <span className="font-semibold text-leaf-900">Upload soil test report (PDF / image)</span>
            <span className="font-deva text-sm text-leaf-900/60">माती परीक्षण अहवाल अपलोड करा</span>
            <input type="file" accept="application/pdf,image/*" className="hidden" onChange={onFile} />
          </label>
        )}

        {status === "analysing" && (
          <div className="mt-8 flex items-center justify-center gap-2 rounded-2xl bg-leaf-50 p-8 text-leaf-700">
            <Loader2 className="h-5 w-5 animate-spin" /> Analysing {fileName}...
          </div>
        )}

        {status === "done" && (
          <div className="mt-8 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-leaf-100 bg-white p-5">
                <p className="text-xs uppercase text-leaf-900/50">Soil pH</p>
                <p className="mt-1 font-bold text-leaf-800">{mockAnalysis.ph}</p>
              </div>
              <div className="rounded-2xl border border-leaf-100 bg-white p-5">
                <p className="text-xs uppercase text-leaf-900/50">Organic Carbon</p>
                <p className="mt-1 font-bold text-leaf-800">{mockAnalysis.oc}</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-leaf-100">
              {mockAnalysis.nutrients.map((n, i) => (
                <div key={n.name} className={`p-5 ${i % 2 ? "bg-leaf-50/40" : "bg-white"}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-leaf-900">{n.name}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${statusColor[n.status]}`}>
                      {n.status} · {n.value}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-leaf-900/60">{n.note}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-leaf-950 p-6 text-leaf-50">
              <h2 className="font-bold text-gold-300">AI Recommendation</h2>
              <p className="mt-2 text-sm text-leaf-100/90">{mockAnalysis.summary}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <ButtonLink href={whatsappLink("मला माझ्या माती परीक्षण अहवालावर सल्ला हवा आहे.")} external variant="whatsapp">
                Discuss with Ram Sir
              </ButtonLink>
              <Button variant="outline" onClick={reset}>
                <RefreshCw className="h-4 w-4" /> Analyse another
              </Button>
            </div>
          </div>
        )}

        <p className="mt-6 text-xs text-leaf-900/50">
          Demo analysis. In production this uses OCR + AI to parse real soil test reports.
        </p>
      </div>
    </Container>
  );
}
