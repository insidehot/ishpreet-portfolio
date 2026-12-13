import { Mail, MessageCircle, Globe } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import TornPaper from "@/components/ui/TornPaper";
import ContactForm from "./ContactForm";
import { site } from "@/data/site";

const links = [
  { label: site.email, href: `mailto:${site.email}`, Icon: Mail },
  { label: "+91 70098 42667 · WhatsApp", href: `https://wa.me/${site.whatsapp}`, Icon: MessageCircle },
  { label: "InsideHost", href: site.companyUrl, Icon: Globe },
];

export default function Contact() {
  return (
    <section id="contact" className="relative bg-brand px-5 pb-24 pt-20 text-paper">
      <TornPaper fill="#F0443E" seed={10} flip />
      <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <SectionHeading title={"LET'S CREATE\nSOMETHING\nREMARKABLE."} tone="paper" className="[&_h2]:text-[clamp(3rem,9vw,9rem)] [&_h2]:leading-[0.88]" />
          <p className="mt-6 max-w-lg text-base leading-7 text-paper/85">Have a project, a collaboration idea, or just want to say hello? Tell me what you&apos;re thinking.</p>
          <ul className="mt-10 space-y-4 text-base font-bold sm:text-xl">
            {links.map(({ label, href, Icon }) => <li key={label}><a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className="link-under inline-flex max-w-full items-center gap-3 break-all"><Icon size={22} className="shrink-0" aria-hidden />{label}</a></li>)}
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
