export interface Tool {
  id: string;
  name: string;
  group: "software" | "ai";
  /** SVG file inside /public/icons/tools */
  icon: string;
  url: string;
}
