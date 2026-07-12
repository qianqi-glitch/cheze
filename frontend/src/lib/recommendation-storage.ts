import type { ReportVehicle, UserProfile } from "@/components/recommendation/mock-report";

export type RecommendationPayload = {
  userProfile: UserProfile;
  recommendations: ReportVehicle[];
  isDemo: boolean;
};

const STORAGE_KEY = "cheze.recommendation-report";

export function saveRecommendationPayload(payload: RecommendationPayload) {
  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function loadRecommendationPayload(): RecommendationPayload | null {
  const raw = window.sessionStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as RecommendationPayload;
  } catch {
    return null;
  }
}

