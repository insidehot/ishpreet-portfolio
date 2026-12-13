import SectionHeading from "@/components/ui/SectionHeading";
import Gallery from "@/components/ui/Gallery";
import TornPaper from "@/components/ui/TornPaper";
import Marquee from "@/components/ui/Marquee";
import { byCategory } from "@/data/projects";

export default function PosterGallery() {
  return (
    <section id="posters" className="grid-paper relative px-5 pb-24 pt-20">
      <TornPaper fill="#F2F1EB" seed={3} flip />
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading title="POSTERS." note="loud shapes, louder type" />
        <Gallery projects={byCategory("poster")} layoutClass="mt-14 columns-2 gap-4 md:gap-6 lg:columns-3 xl:columns-4" sizes="(max-width:1024px) 50vw, 25vw" scatter />
      </div>
      <Marquee items={["Posters", "Print", "Type", "Colour"]} className="mt-20 text-8xl text-ink/10" seconds={50} />
    </section>
  );
}
