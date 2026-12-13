import Image from "next/image";
import type { Tool } from "@/types/tool";

/** Renders a real brand SVG from /public/icons/tools. Never a generic stand-in icon. */
export default function ToolIcon({ tool, size = 72 }: { tool: Tool; size?: number }) {
  return <Image src={tool.icon} alt={`${tool.name} logo`} width={size} height={size} unoptimized className="h-full w-full object-contain" />;
}
