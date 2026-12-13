import SectionHeading from "@/components/ui/SectionHeading";
import Gallery from "@/components/ui/Gallery";
import TornPaper from "@/components/ui/TornPaper";
import { byCategory } from "@/data/projects";

export default function SocialMedia() {
  return (
    <section id="social" className="grid-dark relative px-5 pb-24 pt-20 text-paper">
      <TornPaper fill="#101010" seed={4} />
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading title="SOCIAL MEDIA." note="promos, ads and campaign sets" />
        <p className="mt-6 max-w-lg text-lg text-grey">Instagram creatives, advertisements and promotional graphics designed to work at thumb-scroll speed.</p>
        <Gallery projects={byCategory("social")} layoutClass="mt-12 columns-2 gap-4 md:gap-6 lg:columns-3" sizes="(max-width:1024px) 50vw, 33vw" scatter dark />
      </div>
    </section>
  );
}
