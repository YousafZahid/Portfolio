import Hero from "./home/Hero";
import About from "./home/About";
import Work from "./home/Work";
import WorkWithMe from "./home/WorkWithMe";
import Story from "./home/Story";
import Toolbox from "./home/Toolbox";
import Contact from "./home/Contact";
import Footer from "./home/Footer";

// His approved order, each section in reference 8's language: hero, statement and who-am-I cards, the work,
// the picker (his story), tools, the grey accordion stage (work with me), contact and the footer.
export default function Home() {
  return (
    <>
      <main className="page-in">
        <Hero />
        <About />
        <Work />
        <Story />
        <Toolbox />
        <WorkWithMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
