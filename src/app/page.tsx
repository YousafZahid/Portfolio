import Hero from "./home/Hero";
import About from "./home/About";
import Work from "./home/Work";
import Story from "./home/Story";
import WorkWithMe from "./home/WorkWithMe";
import Contact from "./home/Contact";
import Footer from "./home/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Work />
        <Story />
        <WorkWithMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
