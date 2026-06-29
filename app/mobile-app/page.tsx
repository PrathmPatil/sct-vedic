import type { Metadata } from "next";
import { Bell, Sprout, ShoppingBag, BookOpen, CloudSun, Smartphone } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Mobile App",
  description: "Get crop advisory, notifications and product updates on the SCT Vedic mobile app.",
};

const features = [
  { icon: Sprout, title: "Crop Advisory", desc: "Personalised advisory for your crops & region." },
  { icon: Bell, title: "Smart Notifications", desc: "Disease alerts, spray reminders & weather warnings." },
  { icon: ShoppingBag, title: "Product Updates", desc: "New products, offers and dealer locator." },
  { icon: BookOpen, title: "Learning Library", desc: "Videos, guides and courses offline." },
  { icon: CloudSun, title: "Weather Advisory", desc: "Hyper-local weather based recommendations." },
  { icon: Smartphone, title: "AI Assistant", desc: "Marathi AI chat right in your pocket." },
];

export default function MobileAppPage() {
  return (
    <>
      <Section className="bg-gradient-to-br from-leaf-700 to-leaf-900 text-white">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
              <Smartphone className="h-3.5 w-3.5" /> Coming soon to Play Store & App Store
            </span>
            <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl text-balance">
              Your farm advisor, in your pocket
            </h1>
            <p className="font-deva mt-3 text-lg text-leaf-100">तुमचा शेती सल्लागार, तुमच्या खिशात</p>
            <p className="mt-5 max-w-lg text-leaf-100/80">
              Get crop advisory, disease alerts, weather-based recommendations, the Marathi AI
              assistant and product updates — all in one app.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#" variant="gold" size="lg">Download for Android</ButtonLink>
              <ButtonLink href="#" variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10">
                Download for iOS
              </ButtonLink>
            </div>
          </div>

          {/* phone mockup */}
          <div className="flex justify-center">
            <div className="animate-float relative h-[28rem] w-60 rounded-[2.5rem] border-8 border-leaf-950 bg-leaf-50 shadow-2xl">
              <div className="absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-leaf-950" />
              <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-leaf-900">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-leaf-600 text-white">
                  <Sprout className="h-8 w-8" />
                </span>
                <p className="text-lg font-extrabold text-leaf-800">SCT Vedic</p>
                <p className="font-deva text-sm text-earth-600">शेतकऱ्यांचा डिजिटल साथीदार</p>
                <div className="mt-2 w-full space-y-2">
                  {["🌱 Crop Advisory", "🔔 Alerts", "🤖 AI Assistant"].map((x) => (
                    <div key={x} className="rounded-xl bg-white px-3 py-2 text-left text-sm shadow-sm">{x}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading center eyebrow="App Features" title="Everything a farmer needs" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-leaf-100 bg-white p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-leaf-100 text-leaf-600">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-leaf-900">{f.title}</h3>
              <p className="mt-2 text-sm text-leaf-900/60">{f.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
