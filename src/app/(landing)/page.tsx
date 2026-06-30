import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import ActiveNodes from "@/components/landing/ActiveNodes";
import LatestResearch from "@/components/landing/LatestResearch";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ActiveNodes />
      <LatestResearch />
    </>
  );
}
