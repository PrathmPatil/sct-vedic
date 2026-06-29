import type { Metadata } from "next";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { Section, SectionHeading, Badge } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { events } from "@/lib/data";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Events & Workshops",
  description: "Upcoming training programs, field visits, seminars and webinars. Register online.",
};

const typeColors: Record<string, string> = {
  Workshop: "bg-leaf-100 text-leaf-700",
  "Field Visit": "bg-earth-100 text-earth-700",
  Seminar: "bg-gold-100 text-gold-700",
  Webinar: "bg-blue-100 text-blue-700",
};

export default function EventsPage() {
  return (
    <>
      <Section className="bg-gradient-to-b from-leaf-50 to-background pb-8 bg-field">
        <SectionHeading
          eyebrow="Events & Workshops"
          title="Meet, learn & grow together"
          titleMr="एकत्र शिका आणि वाढा"
          description="Join field days, hands-on workshops, live seminars and free online webinars with Ram Sir."
        />
      </Section>

      <Section className="pt-4">
        <div className="space-y-5">
          {events.map((e) => {
            const date = new Date(e.date);
            return (
              <div key={e.slug} className="grid gap-5 rounded-3xl border border-leaf-100 bg-white p-6 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                <div className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-leaf-600 text-white">
                  <span className="text-2xl font-extrabold">{date.getDate()}</span>
                  <span className="text-xs uppercase">{date.toLocaleString("en", { month: "short" })}</span>
                </div>
                <div>
                  <Badge className={typeColors[e.type]}>{e.emoji} {e.type}</Badge>
                  <h2 className="mt-2 text-xl font-bold text-leaf-900">{e.title}</h2>
                  <p className="font-deva text-earth-600">{e.titleMr}</p>
                  <p className="mt-2 text-sm text-leaf-900/60">{e.description}</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-leaf-900/60">
                    <span className="inline-flex items-center gap-1"><CalendarDays className="h-4 w-4" /> {e.date}</span>
                    <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" /> {e.location}</span>
                    <span className="inline-flex items-center gap-1"><Users className="h-4 w-4" /> {e.seats} seats</span>
                  </div>
                </div>
                <ButtonLink href={whatsappLink(`मला '${e.title}' कार्यक्रमासाठी नोंदणी करायची आहे.`)} external variant="primary">
                  Register
                </ButtonLink>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
