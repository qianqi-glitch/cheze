import { AlertTriangle } from "lucide-react";

export function WarningCard({ title, description }: { title: string; description: string }) {
  return (
    <article className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
        <AlertTriangle className="h-5 w-5" />
      </div>
      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
    </article>
  );
}

