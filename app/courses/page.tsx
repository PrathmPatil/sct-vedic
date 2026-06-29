import type { Metadata } from "next";
import { BookOpen, Award, PlayCircle, CheckCircle2 } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { courses } from "@/lib/data";
import { formatINR } from "@/lib/utils";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Training Programs & Courses",
  description: "Online courses on natural farming, pomegranate and grape cultivation with certificates.",
};

const features = [
  { icon: PlayCircle, label: "Video Lessons" },
  { icon: Award, label: "Certificates" },
  { icon: CheckCircle2, label: "Quizzes" },
  { icon: BookOpen, label: "Lifetime Access" },
];

export default function CoursesPage() {
  return (
    <>
      <Section className="bg-gradient-to-b from-leaf-50 to-background pb-8 bg-field">
        <SectionHeading
          eyebrow="Training Programs"
          title="Learn vedic farming, step by step"
          titleMr="वैदिक शेती शिका, टप्प्याटप्प्याने"
          description="Structured online courses with video lessons, quizzes and certificates — learn at your own pace."
        />
        <div className="mt-8 flex flex-wrap gap-4">
          {features.map((f) => (
            <span key={f.label} className="inline-flex items-center gap-2 rounded-full border border-leaf-200 bg-white px-4 py-2 text-sm font-medium text-leaf-800">
              <f.icon className="h-4 w-4 text-leaf-600" /> {f.label}
            </span>
          ))}
        </div>
      </Section>

      <Section className="pt-4">
        <div className="grid gap-6 lg:grid-cols-3">
          {courses.map((c) => (
            <div key={c.slug} className="flex flex-col overflow-hidden rounded-3xl border border-leaf-100 bg-white shadow-sm">
              <div className="flex h-36 items-center justify-center bg-leaf-600 text-6xl">{c.emoji}</div>
              <div className="flex flex-1 flex-col p-6">
                <span className="rounded-full bg-leaf-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-leaf-700 w-fit">
                  {c.level}
                </span>
                <h2 className="mt-3 text-xl font-bold text-leaf-900">{c.title}</h2>
                <p className="font-deva text-earth-600">{c.titleMr}</p>
                <p className="mt-2 flex-1 text-sm text-leaf-900/60">{c.description}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-leaf-900/60">
                  <span>{c.lessons} lessons</span>
                  <span>{c.duration}</span>
                  {c.certificate && <span className="inline-flex items-center gap-1 text-leaf-600"><Award className="h-3.5 w-3.5" /> Certificate</span>}
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-leaf-700">{formatINR(c.price)}</span>
                  <ButtonLink href={whatsappLink(`मला '${c.title}' कोर्ससाठी नोंदणी करायची आहे.`)} external variant="primary" size="sm">
                    Enroll
                  </ButtonLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
