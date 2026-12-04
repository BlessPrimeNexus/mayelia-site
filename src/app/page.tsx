import { Hero, Pillars, Stack, Intro, Products, Services, Approach, Ecosystem, Founder, Method, Contact } from "@/components/Sections";
import { MobileBar } from "@/components/MobileBar";

export default function Home() {
  return (
    <main>
      <Hero />
      <section className="pillars-wrap"><Pillars /></section>
      <Stack />
      <Intro />
      <Products />
      <Services />
      <Approach />
      <Ecosystem />
      <Founder />
      <Method />
      <Contact />
      <MobileBar />
    </main>
  );
}
