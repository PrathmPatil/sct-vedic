"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  CloudSun,
  Droplets,
  Thermometer,
  Wind,
  CloudRain,
  SprayCan,
  Search,
} from "lucide-react";
import { Container } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

type Day = {
  day: string;
  temp: number;
  humidity: number;
  rainChance: number;
  wind: number;
};

/** Deterministic mock forecast generator (replace with a real weather API). */
function mockForecast(seed: string): Day[] {
  const base = seed.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const days = ["Today", "Tomorrow", "Day 3", "Day 4", "Day 5"];
  return days.map((day, i) => {
    const n = (base + i * 37) % 100;
    return {
      day,
      temp: 24 + (n % 12),
      humidity: 45 + (n % 45),
      rainChance: (n * (i + 1)) % 100,
      wind: 5 + (n % 20),
    };
  });
}

function advisory(day: Day): { text: string; tone: string } {
  if (day.rainChance > 60)
    return { text: "🌧️ High rain chance — avoid spraying. Ensure drainage.", tone: "bg-blue-50 text-blue-700" };
  if (day.humidity > 80)
    return { text: "💧 High humidity — disease risk. Consider preventive Disease Guard Plus.", tone: "bg-amber-50 text-amber-700" };
  if (day.temp > 33)
    return { text: "🔥 Hot day — irrigate early morning/evening; avoid mid-day spray.", tone: "bg-red-50 text-red-700" };
  return { text: "✅ Good day for spraying & field operations.", tone: "bg-leaf-50 text-leaf-700" };
}

export default function WeatherPage() {
  const [location, setLocation] = useState("");
  const [forecast, setForecast] = useState<Day[] | null>(null);

  return (
    <Container className="py-10">
      <div className="mx-auto max-w-3xl">
        <Link href="/tools" className="inline-flex items-center gap-1 text-sm font-medium text-leaf-600 hover:underline">
          <ChevronLeft className="h-4 w-4" /> All tools
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
            <CloudSun className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold text-leaf-950">Weather-Based Advisory</h1>
            <p className="font-deva text-earth-600">हवामान आधारित सल्ला</p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (location.trim()) setForecast(mockForecast(location.trim().toLowerCase()));
          }}
          className="mt-8 flex gap-2"
        >
          <div className="flex flex-1 items-center gap-2 rounded-full border border-leaf-200 bg-white px-4">
            <Search className="h-5 w-5 text-leaf-400" />
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter your village / city (e.g. Sangli)"
              className="w-full bg-transparent py-2.5 text-sm focus:outline-none"
            />
          </div>
          <Button type="submit">Get Advisory</Button>
        </form>

        {forecast && (
          <div className="mt-8 space-y-4">
            {forecast.map((d) => {
              const adv = advisory(d);
              return (
                <div key={d.day} className="rounded-2xl border border-leaf-100 bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-bold text-leaf-900">{d.day}</span>
                    <div className="flex flex-wrap gap-4 text-sm text-leaf-900/70">
                      <span className="inline-flex items-center gap-1"><Thermometer className="h-4 w-4 text-red-500" /> {d.temp}°C</span>
                      <span className="inline-flex items-center gap-1"><Droplets className="h-4 w-4 text-blue-500" /> {d.humidity}%</span>
                      <span className="inline-flex items-center gap-1"><CloudRain className="h-4 w-4 text-blue-400" /> {d.rainChance}%</span>
                      <span className="inline-flex items-center gap-1"><Wind className="h-4 w-4 text-leaf-500" /> {d.wind} km/h</span>
                    </div>
                  </div>
                  <p className={`mt-3 flex items-center gap-2 rounded-xl px-4 py-2 text-sm ${adv.tone}`}>
                    <SprayCan className="h-4 w-4 shrink-0" /> {adv.text}
                  </p>
                </div>
              );
            })}
            <p className="text-xs text-leaf-900/50">
              Demo forecast. Connect a weather API (e.g. OpenWeather / IMD) for live data.
            </p>
          </div>
        )}
      </div>
    </Container>
  );
}
