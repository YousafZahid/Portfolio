import { Lines } from "../components/ui";
import StoryPicker from "./StoryPicker";

export default function Story() {
  return (
    <section id="story" className="ground scroll-mt-20 py-24 md:py-36" aria-labelledby="story-h">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <Lines
            id="story-h"
            className="text-[10vw] md:col-span-8 md:text-[48px] tracking-[-0.045em]"
            lines={[
              { text: <>My <span className="lime">story</span></> },
              { text: "so far.", indent: "pl-[18%] md:pl-[17%]" },
            ]}
          />
          <p className="mono text-[13px] md:col-span-4 md:text-[17px] leading-[1.5] text-white/85" data-reveal="rise">
            From a computer science degree in Lahore to lead developer, 2021 to now.
          </p>
        </div>
        <div className="mt-14 md:mt-20">
          <StoryPicker />
        </div>
      </div>
    </section>
  );
}
