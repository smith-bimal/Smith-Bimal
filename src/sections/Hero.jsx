import { useTheme } from '../context/ThemeContext';

export default function Hero() {
  const { themeColors } = useTheme();
  return (
    <section id="home" className="py-16 lg:py-20 lg:min-h-screen flex flex-col justify-center">
      <p className={themeColors.text}>Software Engineer at edumerge</p>
      <h1 className="text-5xl xl:text-7xl font-semibold tracking-tight my-6">
        Golak B. Bemal
      </h1>
      <p className="text-2xl md:text-3xl max-w-xl">Full-stack engineer building web and mobile products.</p>
      <p className="mt-5 text-lg text-neutral-300 max-w-xl">
        I build software for college exam teams in Bengaluru. Previously, I maintained four React Native apps and the backend behind a delivery platform.
      </p>
      <div className="flex flex-wrap gap-5 mt-9 items-center">
        <a href="#portfolio" className={`rounded-full px-6 py-3 font-semibold text-black ${themeColors.bg}`}>View projects ↓</a>
        <a href="#resume" className="underline underline-offset-4">Work experience</a>
      </div>
    </section>
  );
}
