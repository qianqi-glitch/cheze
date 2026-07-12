import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { RecommendationReport } from "@/components/recommendation/recommendation-report";

export default function RecommendationPage() {
  return (
    <>
      <Navigation />
      <RecommendationReport />
      <Footer />
    </>
  );
}

