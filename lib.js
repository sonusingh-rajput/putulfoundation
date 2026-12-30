import { posts, categories } from "@/data";

export const allPosts = () => [...posts].sort((a, b) => b.date.localeCompare(a.date));
export const categoryOf = (slug) => categories.find((c) => c.slug === slug);
export const formatDate = (d) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
