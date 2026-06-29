"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ScanLine,
  Upload,
  Loader2,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import { Container } from "@/components/ui/section";
import { Button, ButtonLink } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

type Result = {
  disease: string;
  confidence: number;
  cause: string;
  treatment: string;
  product: string;
};

const sampleResults: Result[] = [
  {
    disease: "Bacterial Blight (तेल्या)",
    confidence: 88,
    cause: "Xanthomonas bacteria, spread by rain & wounds",
    treatment: "Remove infected parts, improve hygiene, preventive vedic copper spray",
    product: "Disease Guard Plus",
  },
  {
    disease: "Powdery Mildew (भुरी)",
    confidence: 81,
    cause: "Fungal infection in dry, warm conditions",
    treatment: "Improve airflow, sulphur-based vedic spray at 10-day intervals",
    product: "Disease Guard Plus",
  },
  {
    disease: "Leaf Curl Virus",
    confidence: 76,
    cause: "Transmitted by whitefly",
    treatment: "Control whitefly vector, boost plant immunity",
    product: "Vedic Neem Shield",
  },
];

export default function DiseaseDetectionPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "scanning" | "done">("idle");
  const [result, setResult] = useState<Result | null>(null);

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setStatus("scanning");
    setResult(null);
    setTimeout(() => {
      setResult(sampleResults[Math.floor(Math.random() * sampleResults.length)]);
      setStatus("done");
    }, 1800);
  }

  function reset() {
    setPreview(null);
    setStatus("idle");
    setResult(null);
  }

  return (
    <Container className="py-10">
      <div className="mx-auto max-w-2xl">
        <Link href="/tools" className="inline-flex items-center gap-1 text-sm font-medium text-leaf-600 hover:underline">
          <ChevronLeft className="h-4 w-4" /> All tools
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-red-600">
            <ScanLine className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold text-leaf-950">Crop Disease Detection</h1>
            <p className="font-deva text-earth-600">फोटोवरून रोग ओळखा</p>
          </div>
        </div>

        {!preview && (
          <label className="mt-8 flex cursor-pointer flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-leaf-300 bg-leaf-50/50 p-12 text-center transition-colors hover:bg-leaf-50">
            <Upload className="h-10 w-10 text-leaf-500" />
            <span className="font-semibold text-leaf-900">Upload a crop / leaf photo</span>
            <span className="font-deva text-sm text-leaf-900/60">पिकाचा किंवा पानाचा फोटो अपलोड करा</span>
            <input type="file" accept="image/*" className="hidden" onChange={onFile} />
          </label>
        )}

        {preview && (
          <div className="mt-8">
            <div className="overflow-hidden rounded-3xl border border-leaf-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="uploaded crop" className="max-h-80 w-full object-cover" />
            </div>

            {status === "scanning" && (
              <div className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-leaf-50 p-5 text-leaf-700">
                <Loader2 className="h-5 w-5 animate-spin" /> Analysing image with AI...
              </div>
            )}

            {status === "done" && result && (
              <div className="mt-5 rounded-3xl border border-red-100 bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-sm font-bold text-red-700">
                    <AlertTriangle className="h-4 w-4" /> {result.disease}
                  </span>
                  <span className="text-sm font-semibold text-leaf-700">{result.confidence}% match</span>
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <Field k="Cause" v={result.cause} />
                  <Field k="Treatment" v={result.treatment} />
                  <Field k="Recommended product" v={result.product} />
                </dl>
                <div className="mt-5 flex flex-wrap gap-3">
                  <ButtonLink href={whatsappLink(`मला माझ्या पिकावरील ${result.disease} बद्दल मदत हवी आहे.`)} external variant="whatsapp">
                    Confirm with Ram Sir
                  </ButtonLink>
                  <Button variant="outline" onClick={reset}>
                    <RefreshCw className="h-4 w-4" /> Scan another
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        <p className="mt-6 text-xs text-leaf-900/50">
          Demo detection. In production this connects to a Vision AI model trained on crop diseases.
          Always confirm critical decisions with an expert.
        </p>
      </div>
    </Container>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="font-semibold text-leaf-900">{k}</dt>
      <dd className="text-leaf-900/70">{v}</dd>
    </div>
  );
}
