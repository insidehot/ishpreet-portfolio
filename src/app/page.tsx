import Hero from "@/components/sections/Hero";
import Introduction from "@/components/sections/Introduction";
import Branding from "@/components/sections/Branding";
import BrandingCaseStudy from "@/components/sections/BrandingCaseStudy";
import PosterGallery from "@/components/sections/PosterGallery";
import SocialMedia from "@/components/sections/SocialMedia";
import ThumbnailGallery from "@/components/sections/ThumbnailGallery";
import CreativeExperiments from "@/components/sections/CreativeExperiments";
import About from "@/components/sections/About";
import InsideHost from "@/components/sections/InsideHost";
import Toolkit from "@/components/sections/Toolkit";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <Branding />
      <BrandingCaseStudy />
      <PosterGallery />
      <SocialMedia />
      <ThumbnailGallery />
      <CreativeExperiments />
      <About />
      <InsideHost />
      <Toolkit />
      <Contact />
    </>
  );
}
