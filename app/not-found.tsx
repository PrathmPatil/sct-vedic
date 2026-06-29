import { Sprout } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-leaf-100 text-leaf-600">
        <Sprout className="h-8 w-8" />
      </span>
      <h1 className="mt-6 text-5xl font-extrabold text-leaf-950">404</h1>
      <p className="mt-2 text-lg font-semibold text-leaf-900">Page not found</p>
      <p className="font-deva mt-1 text-earth-700">हे पान सापडले नाही</p>
      <div className="mt-6 flex gap-3">
        <ButtonLink href="/">Back to Home</ButtonLink>
        <ButtonLink href="/ai-assistant" variant="outline">Ask AI Assistant</ButtonLink>
      </div>
    </Container>
  );
}
