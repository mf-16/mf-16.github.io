import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { AboutMeSection } from "./sections/AboutMeSection";
import { MyProjectsSection } from "./sections/MyProjectsSection";
import { MySkillsSection } from "./sections/MySkillsSection";

function App() {
  return (
    <>
      <Header />
      <main>
        <AboutMeSection />
        <MyProjectsSection />
        <MySkillsSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
