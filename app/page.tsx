import Image from "next/image";
import Header from "./components/header";
import Hero from "./components/hero";
import PainPoints from "./components/painpoints";
import BundlePreview from "./components/bundlepreview";
import RomanceMasteryKit from "./components/romancemasterykit";
import CoachSection from "./components/coachsection";
import ComparisonSection from "./components/comparisonsection";
import HowItWorks from "./components/howitwork";
import TransformationSection from "./components/transformationsection";
import TestimonialsSection from "./components/testimonialssection";
import FinalCTA from "./components/finalcta";
import FAQSection from "./components/faqsection";
import ClosingSection from "./components/closingsection";
import FinalClosing from "./components/finalclosing";

export default function Home() {
  return (
    <div>
      <Header/>
      <Hero/>
      <PainPoints/>
      <BundlePreview/>
      <RomanceMasteryKit/>
      <CoachSection/>
      <ComparisonSection/>
      <HowItWorks/>
      <TransformationSection/>
      <TestimonialsSection/>
      <FinalCTA/>
      <FAQSection/>
      <ClosingSection/>
      <FinalClosing/>

    </div>
  );
}
