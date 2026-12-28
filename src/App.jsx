import { MotionConfig, motion } from "motion/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SectionHeading from "./components/SectionHeading";
import Hero from "./sections/Hero";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import OpenSource from "./sections/OpenSource";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import * as data from "./data/portfolio";
const sections = [
  ["experience", Experience, data.experiences.length],
  ["projects", Projects, data.projects.length],
  ["openSource", OpenSource, data.openSource.length],
  ["skills", Skills, Object.values(data.skills).some((s) => s.length)],
  ["education", Education, data.education.length],
  [
    "achievements",
    Achievements,
    data.achievements.length + data.certifications.length,
  ],
  [
    "contact",
    Contact,
    data.profile.email || Object.values(data.socials).some(Boolean),
  ],
].filter((s) => s[2]);
const ids = ["home", ...sections.map((s) => s[0])];
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#home">
        Skip to content
      </a>
      <Navbar ids={ids} />
      <main>
        <Hero />
        {sections.map(([id, Component]) => (
          <section key={id} id={id}>
            <motion.div
              initial={{ y: 10 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              className="wrap"
            >
              <SectionHeading title={data.labels[id]} />
              <Component />
            </motion.div>
          </section>
        ))}
      </main>
      <Footer />
    </MotionConfig>
  );
}
