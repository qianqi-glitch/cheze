import { ArrowRight, BadgeCheck, Gauge, Sparkles } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

const features = [
  {
    title: "需求梳理",
    description: "从预算、家庭、通勤、品牌偏好等维度，帮助用户把模糊想法变成清晰条件。",
    icon: BadgeCheck,
  },
  {
    title: "车型对比",
    description: "为不同候选车型保留统一的比较结构，让参数、体验和取舍更容易被看见。",
    icon: Gauge,
  },
  {
    title: "决策辅助",
    description: "后续将接入 AI 能力，生成更贴近个人场景的购车建议和备选方案。",
    icon: Sparkles,
  },
];

export function HomeSections() {
  return (
    <main>
      <section className="container flex min-h-[calc(100vh-4rem)] flex-col justify-center gap-10 py-20 md:py-28">
        <div className="max-w-4xl">
          <p className="mb-6 text-sm font-medium text-muted-foreground">CheZe · AI 选车决策助手</p>
          <h1 className="text-balance text-5xl font-semibold tracking-tight md:text-7xl">
            车择，让选车回到你的真实生活。
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground md:text-xl">
            用更清晰的问题、更安静的界面和更结构化的比较方式，帮助你从繁杂信息里找到适合自己的下一辆车。
          </p>
          <div id="start" className="mt-10">
            <Button asChild size="lg">
              <Link href="/questionnaire">
                开始选车
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="intro" className="border-y bg-muted/40">
        <div className="container grid gap-10 py-24 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div>
            <p className="text-sm font-medium text-muted-foreground">产品介绍</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              少一点噪音，多一点确定感。
            </h2>
          </div>
          <p className="text-lg leading-8 text-muted-foreground">
            车择面向正在购车、换车或初步研究车型的人群。当前版本先建立可靠的产品基础，后续可以逐步加入车型数据、用户偏好建模和 AI 推荐流程。
          </p>
        </div>
      </section>

      <section id="features" className="container py-24">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-medium text-muted-foreground">核心能力</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
            先把判断框架搭稳。
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="rounded-lg border bg-card p-7">
                <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-full bg-muted">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="mt-4 leading-7 text-muted-foreground">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

