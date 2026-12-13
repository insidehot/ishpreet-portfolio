import type { Project, ProjectCategory } from "@/types/project";

const mk = (
  id: string,
  category: ProjectCategory,
  title: string,
  description: string,
  image: string,
  aspectRatio: string,
  alt: string,
  extra: Partial<Project> = {},
): Project => ({ id, category, title, description, image, aspectRatio, alt, ...extra });

const logos: Project[] = [
  mk("logo-nexora", "logo", "Nexora Digital Studio", "Monogram identity for a contemporary digital studio.", "/images/branding/Nexora Digital Studio Monogram.png", "1/1", "Nexora Digital Studio monogram", { featured: true }),
  mk("logo-retro-bean", "logo", "Retro Bean & Brew", "Coffee shop identity with a distinctive visual direction.", "/images/branding/Retro Bean & Brew Coffee Logo.png", "3/4", "Retro Bean and Brew coffee logo"),
  mk("logo-archstone", "logo", "Archstone Construction", "Construction identity built around strength, structure and trust.", "/images/branding/Archstone Construction Logo Poster.png", "3/4", "Archstone Construction logo poster"),
  mk("logo-ecoterra", "logo", "Ecoterra Environment Solutions", "Environment-focused identity with a sustainable visual language.", "/images/branding/Ecoterra Environment Solutions Logo.png", "1/1", "Ecoterra Environment Solutions logo"),
  mk("logo-kappa", "logo", "Kappa Creative Labs", "Bold creative studio identity with a geometric visual mark.", "/images/branding/Kappa Creative Labs Logo.png", "1/1", "Kappa Creative Labs logo"),
  mk("logo-technova", "logo", "Futuristic Technova IT Solutions", "Technology identity with a future-facing visual system.", "/images/branding/Futuristic Technova IT Solutions Logo.png", "1/1", "Technova IT Solutions logo"),
];

const posters: Project[] = [
  mk("poster-samosa", "poster", "Hot & Crispy — Samosa Feast", "Food advertising poster.", "/images/posters/Hot & Crispy Samosa Feast.png", "3/4", "Hot and crispy samosa feast poster"),
  mk("poster-elevis", "poster", "Elevis — InsideHost", "Editorial poster artwork.", "/images/posters/ELEVIS-INSIDHOST.jpg", "7/10", "Elevis InsideHost poster"),
  mk("poster-attention", "poster", "The Attention Economy", "Conceptual editorial collage on digital culture.", "/images/posters/The Attention Economy Collage.png", "1032/1524", "The Attention Economy collage poster"),
  mk("poster-dhurandhar", "poster", "Dhurandhar — Grit, Power & Revenge", "Cinematic film-inspired poster study.", "/images/posters/Dhurandhar_ Grit, Power, and Revenge.png", "3/4", "Dhurandhar poster"),
  mk("poster-travel", "poster", "Mountain Travel Diaries", "Travel poster in teal and gold.", "/images/posters/Teal and Gold Mountain Travel Diaries.png", "3/4", "Mountain travel diaries poster"),
  mk("poster-diljit", "poster", "Diljit Dosanjh — Retro Concert", "Retro music concert poster.", "/images/posters/Diljit Dosanjh Retro Concert Poster.png", "3/4", "Diljit Dosanjh retro concert poster"),
  mk("poster-meteor", "poster", "Royal Enfield — Super Meteor 650", "Motorcycle lifestyle poster.", "/images/posters/Royal Enfield Super Meteor Sunset Poster.png", "3/4", "Royal Enfield Super Meteor 650 poster"),
];

const social: Project[] = [
  mk("social-story", "social", "Every Face Tells a Story", "Editorial storytelling campaign artwork.", "/images/social-media/Every Face Tells a Story.png", "3/4", "Every Face Tells a Story social campaign"),
  mk("social-join-us", "social", "Join Our Team", "Creative careers recruitment campaign.", "/images/social-media/Join Our Team_ Creative Careers.png", "3/4", "Join Our Team recruitment creative"),
  mk("social-brand-growth", "social", "Social Media Brand Growth", "Promotional creative for social media services.", "/images/social-media/Social Media Brand Growth Poster.png", "3/4", "Social Media Brand Growth creative"),
  mk("social-new-drop", "social", "Tricotè — New Drop", "Streetwear product launch campaign.", "/images/social-media/Tricotè New Drop Streetwear Poster.png", "3/4", "Tricote new drop campaign"),
  mk("social-winter-launch", "social", "Tricotè — Winter Launch", "Seasonal fashion launch campaign.", "/images/social-media/Tricotè Winter Launch Campaign.png", "3/4", "Tricote winter launch campaign"),
  mk("social-store-opening", "social", "Voyage — Store Opening", "Retail store opening announcement.", "/images/social-media/Voyage Apparel Store Opening Poster.png", "3/4", "Voyage apparel store opening creative"),
];

const thumbnails: Project[] = [
  mk("thumb-gta", "thumbnail", "Vice City — GTA VI", "A cinematic look at the next chapter.", "/images/thumbnails/Vice City Sunset_ Everything We Know (1).png", "16/9", "GTA VI Vice City YouTube thumbnail", { subcategory: "gaming" }),
  mk("thumb-kashmir", "thumbnail", "The Kashmir Story", "Documentary thumbnail study.", "/images/thumbnails/The Kashmir Story_ A Documentary Collage.png", "16/9", "The Kashmir Story documentary thumbnail", { subcategory: "documentary" }),
  mk("thumb-pubg", "thumbnail", "PUBG Mobile — Next Update", "Gaming update thumbnail.", "/images/thumbnails/PUBG Mobile Next Update Poster.png", "16/9", "PUBG Mobile update thumbnail", { subcategory: "gaming" }),
  mk("thumb-pizza", "thumbnail", "Loaded Chicken Pizza", "Food thumbnail with an appetising composition.", "/images/thumbnails/Loaded Chicken Pizza Delight.png", "16/9", "Loaded chicken pizza thumbnail", { subcategory: "food" }),
  mk("thumb-chicken", "thumbnail", "Juicy & Spicy Grilled Chicken", "Food thumbnail study.", "/images/thumbnails/Juicy & Spicy Grilled Chicken.png", "16/9", "Grilled chicken thumbnail", { subcategory: "food" }),
  mk("thumb-neet", "thumbnail", "NEET Paper Leak Scandal", "Educational news thumbnail.", "/images/thumbnails/NEET Paper Leak Scandal Collage.png", "16/9", "NEET paper leak thumbnail", { subcategory: "education" }),
  mk("thumb-kfold", "thumbnail", "K-Fold Cross Validation", "Machine learning explainer thumbnail.", "/images/thumbnails/K-Fold Cross-Validation Explained.png", "16/9", "K-fold cross validation thumbnail", { subcategory: "education" }),
  mk("thumb-hacking", "thumbnail", "Cyberpunk Hacking Explained", "Technology documentary thumbnail.", "/images/thumbnails/Cyberpunk Hacking Explained.png", "16/9", "Cyberpunk hacking thumbnail", { subcategory: "documentary" }),
];

const experiments: Project[] = [
  mk("exp-japan", "experiment", "Retro Japan — Pop Art", "Pop-art portrait and graphic collage study.", "/images/experiments/Retro Japan Girl Pop-Art Cover.png", "1139/1381", "Retro Japan pop art cover"),
  mk("exp-typography", "experiment", "Creative Typography Collage", "Experimental typography and collage composition.", "/images/experiments/Creative Typography Collage.png", "1184/1328", "Creative typography collage"),
  mk("exp-sherlock", "experiment", "Sherlock Holmes — Photo Manipulation", "Character-led photo manipulation study.", "/images/experiments/Sherlock Holmes_ Observe, Deduce, Solve.png", "3/4", "Sherlock Holmes photo manipulation"),
  mk("exp-abstract", "experiment", "Abstract Orbital Fluid Study", "Abstract forms, depth and colour exploration.", "/images/experiments/Abstract Orbital Fluid Study.png", "3/4", "Abstract orbital fluid study"),
  mk("exp-glitch", "experiment", "Neon Glitch Statue Study", "Glitch and digital distortion experiment.", "/images/experiments/Neon Glitch Statue Study.png", "3/4", "Neon glitch statue study"),
  mk("exp-beyonce", "experiment", "Beyoncé — Red Velvet Spotlight", "Music portrait collage and colour treatment.", "/images/experiments/Beyoncé_ Red Velvet Spotlight.png", "1166/1349", "Beyonce red velvet spotlight"),
];

export const projects: Project[] = [...logos, ...posters, ...social, ...thumbnails, ...experiments];
export const byCategory = (c: ProjectCategory) => projects.filter((p) => p.category === c);
export const thumbnailFilters = ["all", "gaming", "food", "education", "documentary"] as const;
