import { useState, useEffect } from 'react';

// Component imports
import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Resume from './sections/Resume';
import Services from './sections/Services';
import Skills from './sections/Skills';
import Portfolio from './sections/Portfolio';
import Contact from './sections/Contact';
import SideBar from './components/SideBar';
import { useTheme } from './context/ThemeContext';
import DesktopProfile from './components/DesktopProfile';
import { Settings, X } from 'lucide-react';
import ThemeConfigPanel from './components/ThemeConfigPanel';
import { savedBackground } from './components/backgrounds';
import Background from './components/Background';
import Loader from './components/Loader';

function App() {
  const { themeColors, setCurrentTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [configOpen, setConfigOpen] = useState(false);
  const [background, setBackground] = useState(savedBackground);
  const [loading, setLoading] = useState(true);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    let frame;
    const update = () => {
      frame = undefined;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const active = atEnd ? sections.at(-1) :
        sections.findLast(section => section.getBoundingClientRect().top <= window.innerHeight * 0.32);
      setActiveSection(active?.id || 'home');
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const close = event => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setConfigOpen(false);
      }
    };
    window.addEventListener('keydown', close);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('keydown', close);
    };
  }, []);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
      setCurrentTheme(storedTheme);
    } else {
      setCurrentTheme('green');
    }

  }, [])

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!loading) {
      // trigger fade out
      const fadeTimeout = setTimeout(() => setShowLoader(false), 500); // match Loader fade duration
      return () => clearTimeout(fadeTimeout);
    }
  }, [loading]);

  return (
    <div className="bg-neutral-900 text-white relative">
      {showLoader && <Loader onFadeOut={!loading ? () => setShowLoader(false) : undefined} />}
      <Background key={background} mode={background} color={themeColors.text} />

      {/* Mobile menu button */}
      <button
        aria-label="Toggle menu" aria-expanded={menuOpen} className={`md:hidden fixed top-6 right-2 z-50 flex flex-col justify-center items-center w-12 h-12 ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className={`block h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2 mb-1 w-5' : 'mb-1 w-4'}`}></span>
        <span className={`block h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0 w-5' : 'mb-1 w-4'}`}></span>
        <span className={`block h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2 mt-2 w-5' : 'mb-1 w-4'}`}></span>
      </button>

      {/* Sidebar */}
      <SideBar menuOpen={menuOpen} setMenuOpen={setMenuOpen} activeSection={activeSection} configOpen={configOpen} setConfigOpen={setConfigOpen} />

      {/* Theme Configuration Panel */}
      <ThemeConfigPanel background={background} setBackground={setBackground} open={configOpen} setConfigOpen={setConfigOpen} />

      {/* Main Content */}
      <main className="lg:ml-[26rem] lg:mr-30 xl:ml-[28rem] 2xl:ml-[35rem] 2xl:mr-50 relative">
        <button type="button" aria-label="Background and colours" aria-expanded={configOpen}
          onClick={() => setConfigOpen(!configOpen)} className="fixed top-8 -left-1 py-2 px-3 border-2 border-l-0 rounded-r-2xl border-neutral-700 z-50 cursor-pointer bg-neutral-900">
          {configOpen ? <X className="text-neutral-400" /> : <Settings className="setting-spin text-neutral-400" />}
        </button>


        <div className="container mx-auto px-4 md:p-10 relative">
          <Navigation activeSection={activeSection} />
          <DesktopProfile themeColors={themeColors} />
          <Hero />
          <About />
          <Resume />
          <Services />
          <Skills />
          <Portfolio />
          <Contact />
        </div>
      </main>
    </div>
  );
}

export default App;