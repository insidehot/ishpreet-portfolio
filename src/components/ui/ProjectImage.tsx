import Image from "next/image";
import type { Project } from "@/types/project";

interface Props { project: Project; sizes: string; priority?: boolean }

export default function ProjectImage({ project, sizes, priority }: Props) {
  return (
    <div className="relative w-full overflow-hidden bg-grey" style={{ aspectRatio: project.aspectRatio }}>
      <Image src={project.image} alt={project.alt} fill sizes={sizes} priority={priority} loading={priority ? undefined : "lazy"}
        unoptimized={project.image.endsWith(".svg")} className="img-zoom object-cover" />
    </div>
  );
}
