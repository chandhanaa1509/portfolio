import NameCard from "./components/NameCard";
import AboutCard from "./components/AboutCard";
import LinksGrid from "./components/LinksGrid";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Involvement from "./components/Involvement";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen w-full">
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-8">

        <NameCard />

        <AboutCard />

        <LinksGrid />

        <Projects />

        <Skills />

        <Education />

        {/*<Certifications /> */}

        <Involvement />

        <Footer />

      </main>
    </div>
  );
}