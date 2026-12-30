import Banner from "@/components/Banner";
import EventList from "@/components/EventList";
import { categories } from "@/data";
import { categoryOf } from "@/lib";

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: c.slug }));
export async function generateMetadata({ params }) {
  return { title: categoryOf((await params).category)?.name };
}

export default async function Category({ params }) {
  const c = categoryOf((await params).category);
  return (<><Banner title={c.name} text={c.text} /><EventList category={c.slug} /></>);
}
