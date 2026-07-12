import { Check } from "lucide-react";

export function ReasonTimeline({ reasons }: { reasons: string[] }) {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <p className="text-sm font-medium text-muted-foreground">Recommendation Reasons</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight">推荐理由</h2>
      <div className="mt-8 space-y-0">
        {reasons.map((reason, index) => (
          <div key={reason} className="grid grid-cols-[2rem_1fr] gap-4">
            <div className="flex flex-col items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-background">
                <Check className="h-4 w-4" />
              </div>
              {index < reasons.length - 1 && <div className="h-10 w-px bg-border" />}
            </div>
            <p className="pt-1 text-base font-medium">{reason}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

