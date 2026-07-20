import { Feather } from "lucide-react";
import { Divider } from "@/components/Divider";

export function Footer() {
  return (
    <footer className="mt-16 pb-28 pt-4 text-center text-sm text-foreground-muted">
      <Divider symbol="✒" />
      <p className="flex items-center justify-center gap-2">
        <Feather className="h-4 w-4 text-accent-gold" strokeWidth={1.5} />
        Beautiful Words &middot; a small lexicon, kept with care
      </p>
    </footer>
  );
}
