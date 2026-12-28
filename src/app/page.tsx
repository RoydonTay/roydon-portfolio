import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import ProjectsAndPublicationsSection from "../components/ProjectsAndPublicationsSection.jsx";
import WritingSection from "../components/WritingSection.jsx";
import ExperienceSection from "../components/ExperienceSection.jsx";
import EducationSection from "../components/EducationSection.jsx";
import Footer from "../components/Footer.jsx";
import { getPublishedPosts } from "../lib/notion";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <Navbar />
      <main id="main-content" className="home-main">
        <div className="container">
          <Hero />
          <ProjectsAndPublicationsSection />
          <WritingSection posts={posts} />
          <ExperienceSection />
          <EducationSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
