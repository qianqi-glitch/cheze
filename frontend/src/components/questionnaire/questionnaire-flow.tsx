"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { mockRecommendations, mockUserProfile, type ReportVehicle, type UserProfile } from "@/components/recommendation/mock-report";
import { saveRecommendationPayload } from "@/lib/recommendation-storage";
import { cn } from "@/lib/utils";

type QuestionnaireAnswers = {
  basicInfo: {
    age: string;
    city: string;
    budget: string;
  };
  family: {
    familyMembers: string;
    hasChildren: string;
    rearPassengerSpace: string;
  };
  usage: {
    mainPurpose: string;
    dailyDrivingDistance: string;
    highwayFrequency: string;
  };
  vehiclePreference: {
    vehicleType: string;
    energyType: string;
    brandPreference: string;
  };
  priorities: {
    price: number;
    comfort: number;
    technology: number;
    performance: number;
    space: number;
    safety: number;
    brand: number;
    maintenanceCost: number;
  };
  additionalNeeds: string;
};

const initialAnswers: QuestionnaireAnswers = {
  basicInfo: {
    age: "",
    city: "",
    budget: "",
  },
  family: {
    familyMembers: "",
    hasChildren: "",
    rearPassengerSpace: "",
  },
  usage: {
    mainPurpose: "",
    dailyDrivingDistance: "",
    highwayFrequency: "",
  },
  vehiclePreference: {
    vehicleType: "",
    energyType: "",
    brandPreference: "",
  },
  priorities: {
    price: 3,
    comfort: 3,
    technology: 3,
    performance: 3,
    space: 3,
    safety: 3,
    brand: 3,
    maintenanceCost: 3,
  },
  additionalNeeds: "",
};

const steps = [
  "用户基本信息",
  "家庭情况",
  "用车场景",
  "车辆偏好",
  "个人优先级",
  "补充需求",
];

const options = {
  age: ["25岁以下", "25-35岁", "35-45岁", "45岁以上"],
  budget: ["10万以下", "10万-20万", "20万-30万", "30万-50万", "50万以上"],
  familyMembers: ["单身", "两人家庭", "有孩子家庭", "多代同住家庭"],
  hasChildren: ["是", "否"],
  rearPassengerSpace: ["低", "中", "高"],
  mainPurpose: ["日常通勤", "家庭出行", "商务接待", "长途旅行", "户外活动"],
  dailyDrivingDistance: ["20公里以内", "20-50公里", "50公里以上"],
  highwayFrequency: ["很少", "偶尔", "经常"],
  vehicleType: ["轿车", "SUV", "MPV", "无偏好"],
  energyType: ["纯电", "混动", "燃油", "无偏好"],
  brandPreference: ["豪华品牌", "中国品牌", "合资品牌", "无偏好"],
};

const priorityFields = [
  { key: "price", label: "价格重要性" },
  { key: "comfort", label: "舒适性重要性" },
  { key: "technology", label: "科技配置重要性" },
  { key: "performance", label: "性能重要性" },
  { key: "space", label: "空间重要性" },
  { key: "safety", label: "安全重要性" },
  { key: "brand", label: "品牌重要性" },
  { key: "maintenanceCost", label: "养护成本重要性" },
] as const;

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

function OptionGroup({
  label,
  value,
  choices,
  onChange,
}: {
  label: string;
  value: string;
  choices: string[];
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium text-foreground">{label}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {choices.map((choice) => (
          <button
            key={choice}
            type="button"
            onClick={() => onChange(choice)}
            className={cn(
              "min-h-12 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
              value === choice
                ? "border-foreground bg-foreground text-background"
                : "bg-background text-foreground hover:bg-muted",
            )}
          >
            {choice}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function StepTitle({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-muted-foreground md:text-base">{description}</p>
    </div>
  );
}

export function QuestionnaireFlow() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuestionnaireAnswers>(initialAnswers);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const progress = ((currentStep + 1) / steps.length) * 100;

  const goNext = () => setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
  const goPrevious = () => setCurrentStep((step) => Math.max(step - 1, 0));

  const handleSubmit = async () => {
    const requestPayload = {
      source: "cheze_questionnaire",
      language: "zh-CN",
      version: "sprint-6",
      answers,
    };

    try {
      setIsSubmitting(true);
      setSubmitError("");
      const response = await fetch(`${apiBaseUrl}/api/v1/recommendations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestPayload),
      });

      if (!response.ok) {
        throw new Error("Recommendation service unavailable");
      }

      const data = (await response.json()) as BackendRecommendation[];
      if (data.length === 0) {
        throw new Error("No recommendations returned");
      }
      saveRecommendationPayload({
        userProfile: buildUserProfile(answers),
        recommendations: data.map(mapBackendRecommendation),
        isDemo: false,
      });
      router.push("/recommendation");
    } catch {
      setSubmitError("服务暂时不可用，请稍后重试");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openDemoReport = () => {
    saveRecommendationPayload({
      userProfile: mockUserProfile,
      recommendations: mockRecommendations,
      isDemo: true,
    });
    router.push("/recommendation");
  };

  return (
    <main className="bg-background">
      <section className="container py-12 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10">
            <p className="text-sm font-medium text-muted-foreground">车择问卷</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              描述你的购车需求
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
              用六个步骤整理预算、家庭、场景和偏好。当前只保存到前端状态，为后续接入 DeepSeek API 做好数据准备。
            </p>
          </div>

          <div className="mb-8 space-y-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>
                第 {currentStep + 1} 步 / 共 {steps.length} 步
              </span>
              <span>{steps[currentStep]}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-foreground transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="hidden grid-cols-6 gap-2 md:grid">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className={cn(
                    "rounded-full px-3 py-2 text-center text-xs",
                    index <= currentStep ? "bg-foreground text-background" : "bg-muted text-muted-foreground",
                  )}
                >
                  {step}
                </div>
              ))}
            </div>
          </div>

          <form className="rounded-2xl border bg-card p-6 shadow-sm md:p-10" onSubmit={(event) => event.preventDefault()}>
            {currentStep === 0 && (
              <div className="space-y-8">
                <StepTitle title="用户基本信息" description="先确认基础背景，让推荐逻辑有清晰起点。" />
                <OptionGroup
                  label="年龄"
                  value={answers.basicInfo.age}
                  choices={options.age}
                  onChange={(age) => setAnswers({ ...answers, basicInfo: { ...answers.basicInfo, age } })}
                />
                <label className="block space-y-3">
                  <span className="text-sm font-medium">城市</span>
                  <input
                    value={answers.basicInfo.city}
                    onChange={(event) =>
                      setAnswers({
                        ...answers,
                        basicInfo: { ...answers.basicInfo, city: event.target.value },
                      })
                    }
                    placeholder="例如：上海"
                    className="h-12 w-full rounded-lg border bg-background px-4 text-sm outline-none transition-colors focus:border-foreground"
                  />
                </label>
                <OptionGroup
                  label="预算"
                  value={answers.basicInfo.budget}
                  choices={options.budget}
                  onChange={(budget) => setAnswers({ ...answers, basicInfo: { ...answers.basicInfo, budget } })}
                />
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-8">
                <StepTitle title="家庭情况" description="家庭结构会直接影响空间、座椅和安全配置的优先级。" />
                <OptionGroup
                  label="家庭成员"
                  value={answers.family.familyMembers}
                  choices={options.familyMembers}
                  onChange={(familyMembers) =>
                    setAnswers({ ...answers, family: { ...answers.family, familyMembers } })
                  }
                />
                <OptionGroup
                  label="是否有孩子"
                  value={answers.family.hasChildren}
                  choices={options.hasChildren}
                  onChange={(hasChildren) =>
                    setAnswers({ ...answers, family: { ...answers.family, hasChildren } })
                  }
                />
                <OptionGroup
                  label="后排乘坐空间需求"
                  value={answers.family.rearPassengerSpace}
                  choices={options.rearPassengerSpace}
                  onChange={(rearPassengerSpace) =>
                    setAnswers({ ...answers, family: { ...answers.family, rearPassengerSpace } })
                  }
                />
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-8">
                <StepTitle title="用车场景" description="把真实使用频率说清楚，比单看参数更重要。" />
                <OptionGroup
                  label="主要用途"
                  value={answers.usage.mainPurpose}
                  choices={options.mainPurpose}
                  onChange={(mainPurpose) =>
                    setAnswers({ ...answers, usage: { ...answers.usage, mainPurpose } })
                  }
                />
                <OptionGroup
                  label="每日驾驶距离"
                  value={answers.usage.dailyDrivingDistance}
                  choices={options.dailyDrivingDistance}
                  onChange={(dailyDrivingDistance) =>
                    setAnswers({ ...answers, usage: { ...answers.usage, dailyDrivingDistance } })
                  }
                />
                <OptionGroup
                  label="高速频率"
                  value={answers.usage.highwayFrequency}
                  choices={options.highwayFrequency}
                  onChange={(highwayFrequency) =>
                    setAnswers({ ...answers, usage: { ...answers.usage, highwayFrequency } })
                  }
                />
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-8">
                <StepTitle title="车辆偏好" description="保留明确偏好，也允许暂时没有倾向。" />
                <OptionGroup
                  label="车辆类型"
                  value={answers.vehiclePreference.vehicleType}
                  choices={options.vehicleType}
                  onChange={(vehicleType) =>
                    setAnswers({
                      ...answers,
                      vehiclePreference: { ...answers.vehiclePreference, vehicleType },
                    })
                  }
                />
                <OptionGroup
                  label="能源类型"
                  value={answers.vehiclePreference.energyType}
                  choices={options.energyType}
                  onChange={(energyType) =>
                    setAnswers({
                      ...answers,
                      vehiclePreference: { ...answers.vehiclePreference, energyType },
                    })
                  }
                />
                <OptionGroup
                  label="品牌偏好"
                  value={answers.vehiclePreference.brandPreference}
                  choices={options.brandPreference}
                  onChange={(brandPreference) =>
                    setAnswers({
                      ...answers,
                      vehiclePreference: { ...answers.vehiclePreference, brandPreference },
                    })
                  }
                />
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-7">
                <StepTitle title="个人优先级" description="用 1-5 分表达每个维度对你的重要程度。" />
                {priorityFields.map((field) => (
                  <label key={field.key} className="grid gap-3 md:grid-cols-[1fr_2fr_auto] md:items-center">
                    <span className="text-sm font-medium">{field.label}</span>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      step="1"
                      value={answers.priorities[field.key]}
                      onChange={(event) =>
                        setAnswers({
                          ...answers,
                          priorities: {
                            ...answers.priorities,
                            [field.key]: Number(event.target.value),
                          },
                        })
                      }
                      className="accent-foreground"
                    />
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-sm font-medium">
                      {answers.priorities[field.key]}
                    </span>
                  </label>
                ))}
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-8">
                <StepTitle title="补充需求" description="把选项没有覆盖到的真实顾虑留在这里。" />
                <label className="block space-y-3">
                  <span className="text-sm font-medium">还有什么需求想告诉AI？</span>
                  <textarea
                    value={answers.additionalNeeds}
                    onChange={(event) =>
                      setAnswers({
                        ...answers,
                        additionalNeeds: event.target.value,
                      })
                    }
                    rows={7}
                    placeholder="我住上海，没有固定车位，希望维修省心，未来可能有孩子。"
                    className="w-full resize-none rounded-lg border bg-background px-4 py-3 text-sm leading-7 outline-none transition-colors focus:border-foreground"
                  />
                </label>
                {submitError && (
                  <div className="rounded-lg border bg-muted/50 p-4 text-sm text-muted-foreground">
                    <p>{submitError}</p>
                    <Button type="button" variant="secondary" className="mt-4" onClick={openDemoReport}>
                      查看示例推荐报告
                    </Button>
                  </div>
                )}
              </div>
            )}

            <div className="mt-10 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Button type="button" variant="secondary" onClick={goPrevious} disabled={currentStep === 0 || isSubmitting}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                上一步
              </Button>
              {currentStep < steps.length - 1 ? (
                <Button type="button" onClick={goNext} disabled={isSubmitting}>
                  下一步
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button type="button" onClick={handleSubmit} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background/40 border-t-background" />
                      正在分析你的购车需求...
                    </>
                  ) : (
                    <>
                      提交
                      <Check className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

type BackendRecommendation = {
  vehicle: {
    id: string;
    brand: string;
    model: string;
    price_min: number;
    price_max: number;
    vehicle_type: string;
    energy_type: string;
  };
  score: number;
  reasons: string[];
};

function buildUserProfile(values: QuestionnaireAnswers): UserProfile {
  const priorityTags = [
    values.basicInfo.budget,
    values.basicInfo.city,
    values.usage.dailyDrivingDistance ? `每天${values.usage.dailyDrivingDistance}` : "",
    values.vehiclePreference.energyType,
    values.vehiclePreference.vehicleType,
    topPriorityLabel(values.priorities),
  ].filter(Boolean);

  return {
    age: values.basicInfo.age || "未填写",
    city: values.basicInfo.city || "未填写",
    budget: values.basicInfo.budget || "未填写",
    family: values.family.familyMembers || "未填写",
    mainPurpose: values.usage.mainPurpose || "未填写",
    vehiclePreference: [values.vehiclePreference.energyType, values.vehiclePreference.vehicleType]
      .filter(Boolean)
      .join(" ") || "无明确偏好",
    priorityTags,
  };
}

function mapBackendRecommendation(item: BackendRecommendation): ReportVehicle {
  const vehicleName = `${item.vehicle.brand} ${item.vehicle.model}`;
  return {
    id: item.vehicle.id,
    brand: item.vehicle.brand,
    model: item.vehicle.model,
    score: toDisplayScore(item.score),
    priceRange: `${formatPrice(item.vehicle.price_min)}-${formatPrice(item.vehicle.price_max)}`,
    energyType: formatEnergyType(item.vehicle.energy_type),
    vehicleType: formatVehicleType(item.vehicle.vehicle_type),
    tags: item.reasons.slice(0, 3),
    reasons: item.reasons.length > 0 ? item.reasons : [`${vehicleName}综合匹配度较高`],
  };
}

function toDisplayScore(score: number) {
  const normalized = score > 100 ? score / 2 : score;
  return Math.min(99, Math.max(60, Math.round(normalized)));
}

function formatPrice(price: number) {
  return `${(price / 10000).toFixed(price % 10000 === 0 ? 0 : 2)}万`;
}

function formatVehicleType(type: string) {
  return {
    sedan: "轿车",
    suv: "SUV",
    mpv: "MPV",
  }[type] ?? type;
}

function formatEnergyType(type: string) {
  return {
    ev: "纯电",
    hybrid: "混动",
    gasoline: "燃油",
  }[type] ?? type;
}

function topPriorityLabel(priorities: QuestionnaireAnswers["priorities"]) {
  const labels: Record<keyof QuestionnaireAnswers["priorities"], string> = {
    price: "价格",
    comfort: "舒适性",
    technology: "科技配置",
    performance: "性能",
    space: "空间",
    safety: "安全",
    brand: "品牌",
    maintenanceCost: "养护成本",
  };
  const [key] = Object.entries(priorities).sort((a, b) => b[1] - a[1])[0] as [
    keyof QuestionnaireAnswers["priorities"],
    number,
  ];
  return labels[key];
}
