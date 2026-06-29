"use client";

import { useRef, useState, useEffect } from "react";
import { Bot, Send, User, Sparkles, Mic, ImagePlus, Loader2 } from "lucide-react";
import { Container } from "@/components/ui/section";

type Msg = { role: "user" | "assistant"; content: string };

const suggestions = [
  "माझ्या डाळिंबाची पाने पिवळी होत आहेत",
  "Which fertilizer should I use for grapes?",
  "थ्रिप्स नियंत्रणासाठी काय फवारावे?",
  "How much dosage of Soil Charger Pro?",
];

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "नमस्कार! 🌱 मी SCT वैदिक एआय सहाय्यक आहे. तुमच्या पिकाबद्दल मराठी किंवा इंग्रजीत प्रश्न विचारा — रोग, खत, डोस किंवा हंगामी सल्ला.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const next = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history: messages.slice(-6) }),
      });
      const data = await res.json();
      setMessages([...next, { role: "assistant", content: data.reply ?? "..." }]);
    } catch {
      setMessages([
        ...next,
        { role: "assistant", content: "क्षमस्व, काही तांत्रिक अडचण आली. कृपया पुन्हा प्रयत्न करा." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container className="py-10">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-leaf-600 text-white">
            <Bot className="h-7 w-7" />
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-leaf-950">AI Agriculture Assistant</h1>
          <p className="font-deva mt-1 text-earth-700">मराठी शेती सहाय्यक — २४x७ तज्ज्ञ मार्गदर्शन</p>
        </div>

        {/* future features chips */}
        <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 rounded-full bg-leaf-100 px-3 py-1 text-leaf-700"><Mic className="h-3.5 w-3.5" /> Voice (soon)</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-leaf-100 px-3 py-1 text-leaf-700"><ImagePlus className="h-3.5 w-3.5" /> Image disease detection (soon)</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-leaf-100 px-3 py-1 text-leaf-700"><Sparkles className="h-3.5 w-3.5" /> Crop recommendation (soon)</span>
        </div>

        {/* chat window */}
        <div className="mt-6 flex h-[28rem] flex-col overflow-hidden rounded-3xl border border-leaf-100 bg-white shadow-sm">
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    m.role === "user" ? "bg-earth-100 text-earth-700" : "bg-leaf-100 text-leaf-700"
                  }`}
                >
                  {m.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </span>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-earth-600 text-white"
                      : "bg-leaf-50 text-leaf-900"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-leaf-100 text-leaf-700">
                  <Bot className="h-4 w-4" />
                </span>
                <div className="flex items-center gap-2 rounded-2xl bg-leaf-50 px-4 py-2.5 text-sm text-leaf-700">
                  <Loader2 className="h-4 w-4 animate-spin" /> विचार करत आहे...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* suggestions */}
          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-2 border-t border-leaf-100 px-5 py-3">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="font-deva rounded-full border border-leaf-200 px-3 py-1.5 text-xs text-leaf-800 hover:border-leaf-400 hover:bg-leaf-50"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-leaf-100 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="तुमचा प्रश्न इथे लिहा..."
              className="font-deva flex-1 rounded-full border border-leaf-200 px-4 py-2.5 text-sm focus:border-leaf-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-leaf-600 text-white transition-colors hover:bg-leaf-700 disabled:opacity-50"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>

        <p className="mt-3 text-center text-xs text-leaf-900/50">
          AI guidance is advisory. For serious crop problems, contact Ram Sir on WhatsApp.
        </p>
      </div>
    </Container>
  );
}
