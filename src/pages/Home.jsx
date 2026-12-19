import Hero from "../sections/Hero.jsx";
import Intro from "../sections/Intro.jsx";
import Course from "../sections/Course.jsx";
import Membership from "../sections/Membership.jsx";
import Gallery from "../sections/Gallery.jsx";
import Shows from "../sections/Shows.jsx";
import Team from "../sections/Team.jsx";
import HomeCta from "../sections/HomeCta.jsx";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Intro />
      <Course />
      <Membership />
      <Gallery />
      <Shows />
      <Team />
      <HomeCta />
    </main>
  );
}
