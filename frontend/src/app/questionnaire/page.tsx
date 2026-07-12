import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { QuestionnaireFlow } from "@/components/questionnaire/questionnaire-flow";

export default function QuestionnairePage() {
  return (
    <>
      <Navigation />
      <QuestionnaireFlow />
      <Footer />
    </>
  );
}

