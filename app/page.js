import { allPosts } from "@/lib";
import HomeInteractive from "@/components/HomeInteractive";

export default function Home() {
  const recentEvents = allPosts().slice(0, 6);
  return <HomeInteractive recentEvents={recentEvents} />;
}
