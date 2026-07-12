import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { HomeSections } from "@/components/sections/home";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <HomeSections />
      <Footer />
    </>
  );
}

