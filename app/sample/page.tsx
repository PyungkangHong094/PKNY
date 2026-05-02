import { Hero } from "@/components/sections/Hero";
import { InvitationMessage } from "@/components/sections/InvitationMessage";
import { Schedule } from "@/components/sections/Schedule";
import { Gallery } from "@/components/sections/Gallery";
import { Location } from "@/components/sections/Location";
import { Rsvp } from "@/components/sections/Rsvp";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <InvitationMessage />
      <Schedule />
      <Gallery />
      <Location />
      <Rsvp />
    </main>
  );
}
