import Marquee from "@/components/ui/Marquee";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <Marquee items={["Ishpreet Singh", "Graphic Designer", "Visual Creative", "InsideHost"]} className="border-y border-paper/20 py-4 text-5xl text-paper/90" seconds={40} reverse />
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-grey">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <a href="#top" className="link-under text-paper">Back to top</a>
      </div>
    </footer>
  );
}
