"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "number" | "textarea" | "select";
  placeholder?: string;
  options?: string[];
  required?: boolean;
};

export function LeadForm({
  fields,
  submitLabel = "Submit",
  source,
}: {
  fields: Field[];
  submitLabel?: string;
  source: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.currentTarget);
    const payload: Record<string, string> = { source };
    formData.forEach((v, k) => (payload[k] = String(v)));

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setStatus("success");
      setMessage(data.message ?? "Thank you!");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-leaf-200 bg-leaf-50 p-8 text-center">
        <CheckCircle2 className="h-12 w-12 text-leaf-600" />
        <p className="font-deva text-lg font-semibold text-leaf-900">धन्यवाद! 🙏</p>
        <p className="text-sm text-leaf-900/70">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map((f) => (
        <div key={f.name}>
          <label className="block text-sm font-medium text-leaf-900">
            {f.label} {f.required && <span className="text-red-500">*</span>}
          </label>
          {f.type === "textarea" ? (
            <textarea
              name={f.name}
              required={f.required}
              placeholder={f.placeholder}
              rows={4}
              className="mt-1 w-full rounded-xl border border-leaf-200 px-4 py-2.5 text-sm focus:border-leaf-500 focus:outline-none"
            />
          ) : f.type === "select" ? (
            <select
              name={f.name}
              required={f.required}
              defaultValue=""
              className="mt-1 w-full rounded-xl border border-leaf-200 px-4 py-2.5 text-sm focus:border-leaf-500 focus:outline-none"
            >
              <option value="" disabled>
                Select...
              </option>
              {f.options?.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ) : (
            <input
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              placeholder={f.placeholder}
              className="mt-1 w-full rounded-xl border border-leaf-200 px-4 py-2.5 text-sm focus:border-leaf-500 focus:outline-none"
            />
          )}
        </div>
      ))}

      {status === "error" && <p className="text-sm text-red-600">{message}</p>}

      <Button type="submit" size="lg" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> Submitting...
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </form>
  );
}
