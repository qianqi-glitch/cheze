"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { AIConsultantSection } from "@/components/recommendation/ai-consultant-section";
import { mockRecommendations, mockUserProfile, mockWarnings } from "@/components/recommendation/mock-report";
import { ReasonTimeline } from "@/components/recommendation/reason-timeline";
import { RecommendationCard } from "@/components/recommendation/recommendation-card";
import { UserProfileCard } from "@/components/recommendation/user-profile-card";
import { WarningCard } from "@/components/recommendation/warning-card";
import { loadRecommendationPayload, type RecommendationPayload } from "@/lib/recommendation-storage";

export function RecommendationReport() {
  const [payload, setPayload] = useState<RecommendationPayload | null>(null);
  const reportDate = "2026年7月12日";

  useEffect(() => {
    setPayload(
      loadRecommendationPayload() ?? {
        userProfile: mockUserProfile,
        recommendations: mockRecommendations,
        isDemo: true,
      },
    );
  }, []);

  const userProfile = payload?.userProfile ?? mockUserProfile;
  const recommendations =
    payload?.recommendations && payload.recommendations.length > 0
      ? payload.recommendations
      : mockRecommendations;
  const isDemo = payload?.isDemo ?? !payload?.recommendations?.length;
  const topVehicle = recommendations[0];
  const reasons = Array.from(new Set(recommendations.flatMap((vehicle) => vehicle.reasons))).slice(0, 6);

  return (
    <main className="bg-background">
      <section className="container py-12 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-muted-foreground">Decision Report · {reportDate}</p>
              <h1 className="mt-5 text-5xl font-semibold tracking-tight md:text-7xl">
                你的AI购车决策报告
              </h1>
              <p className="mt-6 text-xl leading-8 text-muted-foreground">
                根据你的需求，我们筛选出了最适合你的车型。
              </p>
            </div>
            <div className="rounded-full border px-4 py-2 text-sm text-muted-foreground">
              {isDemo ? "Demo Report" : "Live Recommendation"}
            </div>
          </div>

          <div className="space-y-10 md:space-y-14">
            <UserProfileCard profile={userProfile} />

            <RecommendationCard vehicle={topVehicle} featured />

            <section>
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Top 3 Recommendations</p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight">三款优先考虑车型</h2>
                </div>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {recommendations.slice(0, 3).map((vehicle) => (
                  <RecommendationCard key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>
            </section>

            <AIConsultantSection userProfile={userProfile} recommendations={recommendations.slice(0, 3)} />

            <ReasonTimeline reasons={reasons} />

            <section>
              <div className="mb-6">
                <p className="text-sm font-medium text-muted-foreground">Things to Consider</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight">购车前需要确认的事项</h2>
              </div>
              <div className="grid gap-5 md:grid-cols-4">
                {mockWarnings.map((warning) => (
                  <WarningCard key={warning.title} title={warning.title} description={warning.description} />
                ))}
              </div>
            </section>

            <section className="rounded-3xl border bg-foreground p-8 text-background shadow-sm md:p-12">
              <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm text-background/70">下一步</p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">进入车型横向对比</h2>
                </div>
                <Button size="lg" variant="secondary">
                  开始车型对比
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
