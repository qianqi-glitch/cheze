import type { UserProfile } from "@/components/recommendation/mock-report";

const fields = [
  ["年龄", "age"],
  ["城市", "city"],
  ["预算", "budget"],
  ["家庭情况", "family"],
  ["主要用途", "mainPurpose"],
  ["车辆偏好", "vehiclePreference"],
] as const;

export function UserProfileCard({ profile }: { profile: UserProfile }) {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">用户画像</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">本次决策上下文</h2>
        </div>
        <p className="text-sm text-muted-foreground">基于问卷信息生成</p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {fields.map(([label, key]) => (
          <div key={key} className="rounded-xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-2 text-base font-medium">{profile[key]}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {profile.priorityTags.map((tag) => (
          <span key={tag} className="rounded-full bg-foreground px-3 py-1 text-xs text-background">
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}
