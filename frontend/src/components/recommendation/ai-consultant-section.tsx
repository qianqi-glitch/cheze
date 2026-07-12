"use client";

import { useEffect, useState } from "react";

import type { ReportVehicle } from "@/components/recommendation/mock-report";

type AIConsultantResponse = {
  summary: string;
  vehicle_analysis: {
    vehicle: string;
    strengths: string[];
    weaknesses: string[];
    suitable_for: string;
    risk: string;
  }[];
  consultant_advice: string;
};

type AIConsultantSectionProps = {
  userProfile: Record<string, unknown>;
  recommendations: ReportVehicle[];
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export function AIConsultantSection({ userProfile, recommendations }: AIConsultantSectionProps) {
  const [report, setReport] = useState<AIConsultantResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadConsultantReport() {
      try {
        setIsLoading(true);
        setHasError(false);
        const response = await fetch(`${apiBaseUrl}/api/v1/ai-consultant`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_profile: userProfile,
            recommendations,
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("AI consultant unavailable");
        }

        const data = (await response.json()) as AIConsultantResponse;
        setReport(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          setHasError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadConsultantReport();
    return () => controller.abort();
  }, [recommendations, userProfile]);

  return (
    <section className="rounded-3xl border bg-card p-6 shadow-sm md:p-8">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">AI Vehicle Consultant</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">AI购车顾问</h2>
        </div>
        {isLoading && <span className="text-sm text-muted-foreground">AI购车顾问正在生成建议...</span>}
      </div>

      {isLoading && (
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-32 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      )}

      {!isLoading && hasError && (
        <div className="mt-8 rounded-2xl border bg-muted/50 p-5 text-sm text-muted-foreground">
          AI顾问暂时不可用，基础推荐仍然有效
        </div>
      )}

      {!isLoading && report && (
        <div className="mt-8 space-y-8">
          <div>
            <p className="text-sm font-medium text-muted-foreground">① 综合分析</p>
            <p className="mt-3 text-lg leading-8">{report.summary}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground">② 每辆车分析</p>
            <div className="mt-4 grid gap-4">
              {report.vehicle_analysis.map((vehicle) => (
                <article key={vehicle.vehicle} className="rounded-2xl border bg-background p-5">
                  <h3 className="text-xl font-semibold">{vehicle.vehicle}</h3>
                  <div className="mt-5 grid gap-5 md:grid-cols-2">
                    <AnalysisList title="优势" items={vehicle.strengths} />
                    <AnalysisList title="短板" items={vehicle.weaknesses} />
                  </div>
                  <div className="mt-5 grid gap-4 text-sm md:grid-cols-2">
                    <p className="leading-6 text-muted-foreground">
                      <span className="font-medium text-foreground">适合人群：</span>
                      {vehicle.suitable_for}
                    </p>
                    <p className="leading-6 text-muted-foreground">
                      <span className="font-medium text-foreground">潜在风险：</span>
                      {vehicle.risk}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground">③ AI购车建议</p>
            <p className="mt-3 rounded-2xl bg-muted/50 p-5 text-base leading-8">
              {report.consultant_advice}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

function AnalysisList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-sm font-medium">{title}</p>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
