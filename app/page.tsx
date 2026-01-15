import Hero from "@/components/Hero";
import InfoBar from "@/components/InfoBar";
import Audience from "@/components/Audience";
import WhyAttend from "@/components/WhyAttend";
import Speakers from "@/components/Speakers";
import Agenda from "@/components/Agenda";
import RSVPForm from "@/components/RSVPForm";

export default function Home() {
  return (
    <main>
      <Hero />
      <InfoBar />
      <Audience />
      <WhyAttend />
      <Speakers />
      <RSVPForm />
      <Agenda />
    </main>
  );
}
