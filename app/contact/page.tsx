import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle, Tractor } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { LeadForm, type Field } from "@/components/lead-form";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with SCT Vedic — call, WhatsApp or request a farm visit.",
};

const contactFields: Field[] = [
  { name: "name", label: "Name", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
  { name: "message", label: "Message", type: "textarea", placeholder: "How can we help?" },
];

const visitFields: Field[] = [
  { name: "name", label: "Name", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
  { name: "location", label: "Farm Location", required: true },
  { name: "crop", label: "Main Crop", placeholder: "e.g. Pomegranate" },
];

export default function ContactPage() {
  return (
    <>
      <Section className="bg-gradient-to-b from-leaf-50 to-background pb-8 bg-field">
        <SectionHeading
          eyebrow="Contact Us"
          title="We're here to help"
          titleMr="आम्ही मदतीसाठी आहोत"
          description="Reach out for product info, crop guidance or to request a visit from our team."
        />
      </Section>

      <Section className="pt-4">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* contact info */}
          <div className="space-y-4">
            <InfoCard icon={Phone} title="Call Ram Sir">
              {site.phones.map((p) => (
                <a key={p} href={`tel:${p}`} className="block text-leaf-700 hover:underline">
                  {p}
                </a>
              ))}
            </InfoCard>
            <InfoCard icon={MessageCircle} title="WhatsApp">
              <ButtonLink href={whatsappLink()} external variant="whatsapp" size="sm" className="mt-1">
                Chat now
              </ButtonLink>
            </InfoCard>
            <InfoCard icon={Mail} title="Email">
              <a href={`mailto:${site.email}`} className="text-leaf-700 hover:underline">
                {site.email}
              </a>
            </InfoCard>
            <InfoCard icon={MapPin} title="Address">
              <p className="text-sm text-leaf-900/70">{site.address}</p>
            </InfoCard>
          </div>

          {/* contact form */}
          <div className="rounded-3xl border border-leaf-100 bg-white p-7 shadow-sm">
            <h2 className="text-xl font-bold text-leaf-900">Send a message</h2>
            <div className="mt-5">
              <LeadForm fields={contactFields} submitLabel="Send Message" source="contact" />
            </div>
          </div>

          {/* farm visit */}
          <div id="farm-visit" className="rounded-3xl border border-leaf-100 bg-leaf-50 p-7">
            <h2 className="flex items-center gap-2 text-xl font-bold text-leaf-900">
              <Tractor className="h-5 w-5 text-leaf-600" /> Request a Farm Visit
            </h2>
            <p className="mt-1 text-sm text-leaf-900/60">Our expert can visit and assess your farm.</p>
            <div className="mt-5">
              <LeadForm fields={visitFields} submitLabel="Request Visit" source="farm-visit" />
            </div>
          </div>
        </div>

        {/* map */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-leaf-100">
          <iframe
            title="SCT Vedic location"
            src="https://www.google.com/maps?q=Maharashtra,India&output=embed"
            className="h-80 w-full"
            loading="lazy"
          />
        </div>
      </Section>
    </>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-leaf-100 bg-white p-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-leaf-100 text-leaf-600">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <h3 className="font-bold text-leaf-900">{title}</h3>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  );
}
