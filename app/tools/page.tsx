import type { Metadata } from "next";
import Link from "next/link";
import {
  Calculator,
  Sprout,
  CalendarDays,
  CloudSun,
  ScanLine,
  FileSearch,
  ArrowRight,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Farmer Tools",
  description: "Free smart tools: yield & fertilizer calculators, crop calendar, weather advisory, disease detection and soil report analyzer.",
};

const tools = [
  { href: "/tools/yield-calculator", icon: Calculator, title: "Yield Calculator", desc: "Estimate expected yield, investment & profit.", color: "bg-leaf-100 text-leaf-600" },
  { href: "/tools/fertilizer-calculator", icon: Sprout, title: "Fertilizer Calculator", desc: "Get the right dosage for your area & crop.", color: "bg-earth-100 text-earth-600" },
  { href: "/tools/crop-calendar", icon: CalendarDays, title: "Crop Calendar", desc: "Month-wise guidance for each crop.", color: "bg-gold-100 text-gold-600" },
  { href: "/tools/weather", icon: CloudSun, title: "Weather Advisory", desc: "Weather-based spray & irrigation advice.", color: "bg-blue-100 text-blue-600" },
  { href: "/tools/disease-detection", icon: ScanLine, title: "Disease Detection", desc: "Upload a crop photo to identify disease.", color: "bg-red-100 text-red-600" },
  { href: "/tools/soil-report", icon: FileSearch, title: "Soil Report Analyzer", desc: "Upload soil test for recommendations.", color: "bg-purple-100 text-purple-600" },
];

export default function ToolsPage() {
  return (
    <>
      <Section className="bg-gradient-to-b from-leaf-50 to-background pb-8 bg-field">
        <SectionHeading
          eyebrow="Smart Farmer Tools"
          title="Make better farming decisions"
          titleMr="अधिक चांगले निर्णय घ्या"
          description="Free, easy-to-use tools designed for farmers — calculate, plan and diagnose in seconds."
        />
      </Section>

      <Section className="pt-4">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group flex flex-col rounded-3xl border border-leaf-100 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${t.color}`}>
                <t.icon className="h-7 w-7" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-leaf-900">{t.title}</h2>
              <p className="mt-2 flex-1 text-sm text-leaf-900/60">{t.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-leaf-600">
                Open tool <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
