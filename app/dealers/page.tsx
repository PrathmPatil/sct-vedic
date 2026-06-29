import type { Metadata } from "next";
import { Handshake, TrendingUp, Users, MapPin } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { LeadForm, type Field } from "@/components/lead-form";

export const metadata: Metadata = {
  title: "Dealer & Distributor Network",
  description: "Become an SCT Vedic partner. Join our growing dealer & distributor network.",
};

const benefits = [
  { icon: TrendingUp, title: "Growing demand", desc: "Tap into a 277K+ farmer community actively seeking vedic inputs." },
  { icon: Users, title: "Marketing support", desc: "Benefit from our YouTube reach, content and brand trust." },
  { icon: Handshake, title: "Attractive margins", desc: "Competitive dealer margins and reliable supply." },
  { icon: MapPin, title: "Territory rights", desc: "Protected territory for committed partners." },
];

const fields: Field[] = [
  { name: "name", label: "Full Name", required: true, placeholder: "Your name" },
  { name: "phone", label: "Phone Number", type: "tel", required: true, placeholder: "10-digit mobile" },
  { name: "location", label: "Location (District / Taluka)", required: true, placeholder: "e.g. Sangli" },
  {
    name: "experience",
    label: "Experience in Agri-inputs",
    type: "select",
    options: ["No experience", "1-3 years", "3-5 years", "5+ years"],
    required: true,
  },
  {
    name: "investment",
    label: "Investment Capacity",
    type: "select",
    options: ["Below ₹1 Lakh", "₹1-5 Lakh", "₹5-10 Lakh", "₹10 Lakh+"],
    required: true,
  },
];

export default function DealersPage() {
  return (
    <>
      <Section className="bg-gradient-to-b from-leaf-50 to-background pb-8 bg-field">
        <SectionHeading
          eyebrow="Dealer & Distributor Network"
          title="Partner with SCT Vedic"
          titleMr="SCT वैदिक सोबत भागीदारी करा"
          description="Build a profitable business while helping farmers in your region adopt vedic agriculture."
        />
      </Section>

      <Section className="pt-4">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-leaf-900">Why become a partner?</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {benefits.map((b) => (
                <div key={b.title} className="rounded-2xl border border-leaf-100 bg-white p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-leaf-100 text-leaf-600">
                    <b.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-bold text-leaf-900">{b.title}</h3>
                  <p className="mt-1 text-sm text-leaf-900/60">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-leaf-100 bg-white p-7 shadow-sm">
            <h2 className="text-xl font-bold text-leaf-900">Become a Partner</h2>
            <p className="mt-1 text-sm text-leaf-900/60">Fill the form and our team will reach out.</p>
            <div className="mt-6">
              <LeadForm fields={fields} submitLabel="Apply Now" source="dealer-application" />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
