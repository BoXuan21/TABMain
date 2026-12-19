import Hero from "../sections/Hero.jsx";
import Values from "../sections/Values.jsx";
import Events from "../sections/Events.jsx";
import Intro from "../sections/Intro.jsx";
import Course from "../sections/Course.jsx";
import OpenGym from "../sections/OpenGym.jsx";
import Portal from "../sections/Portal.jsx";
import Membership from "../sections/Membership.jsx";
import Shows from "../sections/Shows.jsx";
import Media from "../sections/Media.jsx";
import Team from "../sections/Team.jsx";
import HomeCta from "../sections/HomeCta.jsx";

// Sections alternate black / white like the brand kit.
export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Values />
      <Events />
      <Intro />
      <Course />
      <OpenGym />
      <Portal />
      <Membership />
      <Shows />
      <Media />
      <Team />
      <HomeCta />
    </main>
  );
}
