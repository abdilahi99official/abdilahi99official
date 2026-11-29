import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Toast({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  if (!message) return null;
  return (
    <div role="status" aria-live="polite" className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm text-card-foreground shadow-xl">
      <span>{message}</span>
      <Button type="button" variant="ghost" size="icon-sm" aria-label="Dismiss notification" onClick={onDismiss}><X aria-hidden="true" /></Button>
    </div>
  );
}
