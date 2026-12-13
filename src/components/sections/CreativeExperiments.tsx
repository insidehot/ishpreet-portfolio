import SectionHeading from "@/components/ui/SectionHeading";
import Gallery from "@/components/ui/Gallery";
import TornPaper from "@/components/ui/TornPaper";
import { byCategory } from "@/data/projects";

export default function CreativeExperiments() {
  return (
    <section id="experiments" className="grid-paper relative border-t-0 px-5 pb-24 pt-8">
      <TornPaper fill="#F2F1EB" seed={6} flip className="hidden" />
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading title={"CREATIVE\nEXPERIMENTS."} tone="ink" note="typography, photo manipulation, abstract play" />
        <Gallery projects={byCategory("experiment")} layoutClass="mt-12 columns-2 gap-4 md:gap-6 lg:columns-3" sizes="(max-width:1024px) 50vw, 33vw" scatter />
      </div>
    </section>
  );
}
