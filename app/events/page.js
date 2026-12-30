import Banner from "@/components/Banner";
import EventList from "@/components/EventList";

export const metadata = { title: "Events" };

export default function Events() {
  return (<><Banner title="Events" text="Weekly news from our work." /><EventList /></>);
}
