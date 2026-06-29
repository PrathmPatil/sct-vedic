"use client";

import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  ImagePlus,
  Paperclip,
  Send,
  FileText,
  Download,
  X,
} from "lucide-react";
import type { ForumMessage, ForumPhoto, ForumFile } from "@/lib/data";
import { cn } from "@/lib/utils";

function fileKind(name: string): ForumFile["kind"] {
  const ext = name.split(".").pop()?.toLowerCase();
  if (ext === "pdf") return "pdf";
  if (ext === "doc" || ext === "docx") return "doc";
  if (["png", "jpg", "jpeg", "webp", "gif"].includes(ext ?? "")) return "image";
  return "other";
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ThreadView({
  slug,
  initialMessages,
}: {
  slug: string;
  initialMessages: ForumMessage[];
}) {
  const [messages, setMessages] = useState<ForumMessage[]>(initialMessages);
  const [text, setText] = useState("");
  const [photos, setPhotos] = useState<ForumPhoto[]>([]);
  const [files, setFiles] = useState<ForumFile[]>([]);
  const photoInput = useRef<HTMLInputElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const storageKey = `sct-forum-${slug}`;

  // Load any messages this user previously posted (persisted locally).
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const extra = JSON.parse(saved) as ForumMessage[];
        if (Array.isArray(extra) && extra.length) {
          // Loaded after mount (not during SSR) to avoid hydration mismatch.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setMessages([...initialMessages, ...extra]);
        }
      }
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  function persist(extra: ForumMessage[]) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(extra));
    } catch {
      /* ignore */
    }
  }

  function onPhotoPick(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    const next = picked.map((f) => ({ src: URL.createObjectURL(f), caption: f.name }));
    setPhotos((p) => [...p, ...next]);
    e.target.value = "";
  }

  function onFilePick(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    const next = picked.map((f) => ({
      name: f.name,
      size: formatSize(f.size),
      kind: fileKind(f.name),
    }));
    setFiles((p) => [...p, ...next]);
    e.target.value = "";
  }

  function post() {
    if (!text.trim() && photos.length === 0 && files.length === 0) return;
    const msg: ForumMessage = {
      id: `local-${Date.now()}`,
      author: "You",
      time: "Just now",
      text: text.trim(),
      photos: photos.length ? photos : undefined,
      files: files.length ? files : undefined,
    };
    const updated = [...messages, msg];
    setMessages(updated);
    // persist only the locally-added messages (those after the initial set)
    persist(updated.slice(initialMessages.length));
    setText("");
    setPhotos([]);
    setFiles([]);
  }

  return (
    <div className="mt-8">
      {/* messages */}
      <div className="space-y-5">
        {messages.map((m) => (
          <div key={m.id} className="rounded-2xl border border-leaf-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold",
                  m.expert ? "bg-leaf-600 text-white" : "bg-earth-100 text-earth-700"
                )}
              >
                {m.author.charAt(0)}
              </span>
              <div>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-leaf-900">
                  {m.author}
                  {m.expert && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-leaf-100 px-2 py-0.5 text-[10px] font-bold uppercase text-leaf-700">
                      <ShieldCheck className="h-3 w-3" /> Expert
                    </span>
                  )}
                </p>
                <p className="text-xs text-leaf-900/50">{m.time}</p>
              </div>
            </div>

            {m.text && <p className="font-deva mt-3 text-leaf-900/80">{m.text}</p>}

            {/* shared photos */}
            {m.photos && m.photos.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-3">
                {m.photos.map((p, i) => (
                  <figure key={i} className="overflow-hidden rounded-xl border border-leaf-100">
                    {p.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.src} alt={p.caption ?? "shared photo"} className="h-32 w-32 object-cover" />
                    ) : (
                      <div className="flex h-32 w-32 items-center justify-center bg-leaf-50 text-5xl">
                        {p.emoji ?? "🖼️"}
                      </div>
                    )}
                    {p.caption && (
                      <figcaption className="bg-white px-2 py-1 text-[10px] text-leaf-900/60 truncate">
                        {p.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}

            {/* file attachments */}
            {m.files && m.files.length > 0 && (
              <div className="mt-3 space-y-2">
                {m.files.map((f, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 rounded-xl border border-leaf-100 bg-leaf-50/50 px-3 py-2"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-leaf-600">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-leaf-900">{f.name}</p>
                      <p className="text-xs text-leaf-900/50">{f.size} · {f.kind.toUpperCase()}</p>
                    </div>
                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-leaf-600 hover:bg-white"
                      aria-label={`Download ${f.name}`}
                    >
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* composer */}
      <div className="mt-8 rounded-2xl border border-leaf-100 bg-white p-5">
        <h2 className="text-sm font-bold text-leaf-900">Add your reply</h2>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder="तुमचे उत्तर लिहा / Write your reply..."
          className="font-deva mt-3 w-full rounded-xl border border-leaf-200 px-4 py-2.5 text-sm focus:border-leaf-500 focus:outline-none"
        />

        {/* staged attachments preview */}
        {(photos.length > 0 || files.length > 0) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {photos.map((p, i) => (
              <span key={`p${i}`} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.caption ?? ""} className="h-16 w-16 rounded-lg object-cover" />
                <button
                  onClick={() => setPhotos((arr) => arr.filter((_, j) => j !== i))}
                  className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white"
                  aria-label="Remove photo"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            {files.map((f, i) => (
              <span key={`f${i}`} className="inline-flex items-center gap-1 rounded-lg bg-leaf-50 px-2 py-1 text-xs text-leaf-800">
                <FileText className="h-3.5 w-3.5" /> {f.name}
                <button onClick={() => setFiles((arr) => arr.filter((_, j) => j !== i))} aria-label="Remove file">
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => photoInput.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-full border border-leaf-200 px-3 py-1.5 text-sm font-medium text-leaf-800 hover:border-leaf-400"
          >
            <ImagePlus className="h-4 w-4" /> Photo
          </button>
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-full border border-leaf-200 px-3 py-1.5 text-sm font-medium text-leaf-800 hover:border-leaf-400"
          >
            <Paperclip className="h-4 w-4" /> File
          </button>
          <button
            type="button"
            onClick={post}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-leaf-600 px-5 py-2 text-sm font-semibold text-white hover:bg-leaf-700"
          >
            <Send className="h-4 w-4" /> Post
          </button>
          <input ref={photoInput} type="file" accept="image/*" multiple className="hidden" onChange={onPhotoPick} />
          <input ref={fileInput} type="file" multiple className="hidden" onChange={onFilePick} />
        </div>
        <p className="mt-3 text-xs text-leaf-900/50">
          Your replies are saved on this device for the demo. Connect a backend to share them with all farmers.
        </p>
      </div>
    </div>
  );
}
