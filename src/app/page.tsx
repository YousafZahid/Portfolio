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
        {/* the lilac field holds still and sinks back while the night sheet slides over it */}
        <div className="stick-hero">
          <Hero />
        </div>
        <div className="night relative z-10 -mt-6 rounded-t-[24px] shadow-[0_-30px_60px_-20px_rgba(12,13,15,0.6)]">
          <About />
          <Work />
          <Story />
          <WorkWithMe />
          <Contact />
          <Footer />
        </div>
      </main>
    </>
  );
}
