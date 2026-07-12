import { Bookmark, GitCompare, Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ReportVehicle } from "@/components/recommendation/mock-report";
import { ScoreCircle } from "@/components/recommendation/score-circle";

export function RecommendationCard({
  vehicle,
  featured = false,
}: {
  vehicle: ReportVehicle;
  featured?: boolean;
}) {
  if (featured) {
    return (
      <section className="overflow-hidden rounded-3xl border bg-card shadow-sm">
        <div className="grid gap-8 p-6 md:grid-cols-[1.15fr_0.85fr] md:p-10">
          <div className="flex min-h-80 flex-col justify-between rounded-2xl bg-muted/60 p-6">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-background px-3 py-1 text-xs text-muted-foreground">
                Top Recommendation
              </span>
              <span className="text-sm text-muted-foreground">车辆图片占位</span>
            </div>
            <div>
              <div className="h-28 rounded-2xl border border-dashed bg-background/60" />
              <p className="mt-5 text-sm text-muted-foreground">未来可替换为真实车型图片或后端媒体字段。</p>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{vehicle.brand}</p>
              <h2 className="mt-3 text-5xl font-semibold tracking-tight">{vehicle.model}</h2>
              <p className="mt-5 text-lg text-muted-foreground">
                在预算、城市通勤、家庭空间和科技配置之间取得最均衡的匹配结果。
              </p>
            </div>
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <ScoreCircle score={vehicle.score} />
              <div className="grid w-full gap-3 sm:grid-cols-3 md:w-auto md:grid-cols-1">
                <Button>
                  <Info className="mr-2 h-4 w-4" />
                  查看详情
                </Button>
                <Button variant="secondary">
                  <GitCompare className="mr-2 h-4 w-4" />
                  加入对比
                </Button>
                <Button variant="ghost">
                  <Bookmark className="mr-2 h-4 w-4" />
                  收藏
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <article className="rounded-2xl border bg-card p-6 shadow-sm transition-transform hover:-translate-y-1">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{vehicle.brand}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">{vehicle.model}</h3>
        </div>
        <div className="rounded-full bg-foreground px-3 py-1 text-sm font-medium text-background">
          {vehicle.score}%
        </div>
      </div>
      <div className="mt-8 grid gap-3 text-sm">
        <InfoRow label="价格区间" value={vehicle.priceRange} />
        <InfoRow label="能源类型" value={vehicle.energyType} />
        <InfoRow label="车辆类型" value={vehicle.vehicleType} />
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {vehicle.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

