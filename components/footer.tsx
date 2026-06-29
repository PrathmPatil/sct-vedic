import Link from "next/link";
import { Sprout, Phone, Mail, MapPin, Video, Camera, Share2 } from "lucide-react";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/section";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Products", href: "/products" },
      { label: "Crop Advisory", href: "/advisory" },
      { label: "AI Assistant", href: "/ai-assistant" },
      { label: "Farmer Tools", href: "/tools" },
    ],
  },
  {
    title: "Knowledge",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Video Library", href: "/videos" },
      { label: "Courses", href: "/courses" },
      { label: "Success Stories", href: "/success-stories" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Forum", href: "/community" },
      { label: "Events", href: "/events" },
      { label: "Dealer Network", href: "/dealers" },
      { label: "Mobile App", href: "/mobile-app" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-leaf-100 bg-leaf-950 text-leaf-100">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-leaf-500 text-white">
                <Sprout className="h-6 w-6" />
              </span>
              <span className="text-lg font-extrabold">SCT Vedic</span>
            </div>
            <p className="font-deva mt-4 max-w-sm text-sm text-leaf-200/80">
              {site.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm text-leaf-200/60">{site.taglineEn}</p>
            <div className="mt-5 flex gap-3">
              <a href={site.social.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf-800 hover:bg-leaf-700">
                <Video className="h-4 w-4" />
              </a>
              <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf-800 hover:bg-leaf-700">
                <Camera className="h-4 w-4" />
              </a>
              <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf-800 hover:bg-leaf-700">
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-300">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-leaf-200/80 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-3 border-t border-leaf-800 pt-6 text-sm text-leaf-200/80 sm:grid-cols-3">
          <p className="inline-flex items-center gap-2">
            <Phone className="h-4 w-4 text-gold-300" />
            {site.phones.join(" / ")}
          </p>
          <p className="inline-flex items-center gap-2">
            <Mail className="h-4 w-4 text-gold-300" />
            {site.email}
          </p>
          <p className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gold-300" />
            {site.address}
          </p>
        </div>

        <p className="mt-8 text-center text-xs text-leaf-200/50">
          © {new Date().getFullYear()} SCT Vedic Agriculture. Since {site.since}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
