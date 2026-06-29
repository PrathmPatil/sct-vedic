"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Phone, Sprout } from "lucide-react";
import { nav, site, whatsappLink } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-leaf-100 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      {/* top utility bar */}
      <div className="hidden bg-leaf-700 text-leaf-50 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-1.5 text-xs">
          <p className="font-deva">{site.tagline}</p>
          <div className="flex items-center gap-4">
            <a href={`tel:${site.phones[0]}`} className="inline-flex items-center gap-1 hover:text-gold-300">
              <Phone className="h-3 w-3" /> {site.phones[0]}
            </a>
            <a href={site.youtube.url} target="_blank" rel="noreferrer" className="hover:text-gold-300">
              YouTube {site.youtube.subscribers}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-leaf-600 text-white">
            <Sprout className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-leaf-800">
              SCT Vedic
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-widest text-earth-600">
              Agriculture
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {nav.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.href)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    active ? "bg-leaf-100 text-leaf-800" : "text-leaf-900/80 hover:bg-leaf-50 hover:text-leaf-800"
                  )}
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-3.5 w-3.5" />}
                </Link>
                {item.children && openMenu === item.href && (
                  <div className="absolute left-0 top-full w-60 pt-2">
                    <div className="rounded-2xl border border-leaf-100 bg-white p-2 shadow-xl shadow-leaf-900/5">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-xl px-3 py-2 text-sm text-leaf-900/80 hover:bg-leaf-50 hover:text-leaf-800"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <ButtonLink href={whatsappLink("नमस्कार, मला SCT वैदिक उत्पादनांची माहिती हवी आहे.")} external variant="whatsapp" size="sm">
            Ask Ram Sir
          </ButtonLink>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-leaf-800 xl:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* mobile menu */}
      {mobileOpen && (
        <div className="border-t border-leaf-100 bg-white xl:hidden">
          <div className="max-h-[70vh] space-y-1 overflow-y-auto px-4 py-4">
            {nav.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 font-medium text-leaf-900"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-3 border-l border-leaf-100 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-3 py-1.5 text-sm text-leaf-900/70"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <ButtonLink
              href={whatsappLink()}
              external
              variant="whatsapp"
              className="mt-3 w-full"
            >
              WhatsApp Ram Sir
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
