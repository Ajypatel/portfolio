import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Frame } from "@/components/frame";
import { Hero } from "@/components/hero";
import { Skills } from "@/components/skills";
import { WorkList } from "@/components/work-list";

export default function HomePage() {
  return (
    <Frame>
      <Hero />
      <WorkList />
      <Experience />
      <Skills />
      <Contact />
    </Frame>
  );
}
