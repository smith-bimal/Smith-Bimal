import { LayoutList } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Portfolio = () => {
  const { themeColors } = useTheme();

  const projects = [
    {
      id: 1,
      title: "FinSage.ai",
      summary: "Compare the financial impact of a career change, investment or major purchase using interactive charts and AI-assisted suggestions.",
      image: "https://raw.githubusercontent.com/smith-bimal/FinSage.ai/refs/heads/main/uploads/landing%20page.png",
      categories: ["React.js", "Node.js", "Express.js", "MongoDB", "Gen AI", "Tailwind"],
      fullWidth: true,
      link: "https://finsage-ai-phi.vercel.app",
      repo: "https://github.com/smith-bimal/FinSage.ai"
    },
    {
      id: 2,
      title: "TripMate",
      summary: "Plan an itinerary, map destinations, compare expenses with a budget and export the trip as a PDF for offline access.",
      image: "tripmate.png",
      categories: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind"],
      fullWidth: false,
      link: "https://tripmate-sand.vercel.app",
      repo: "https://github.com/smith-bimal/TripMate"
    },
    {
      id: 3,
      title: "Hospital Management System",
      image: "hms.png",
      categories: ["Node.js", "Express.js", "MongoDB", "EJS", "Bootstrap"],
      fullWidth: false,
      link: "https://hms-p6kk.onrender.com",
      repo: "https://github.com/smith-bimal/HMS"
    },
    {
      id: 4,
      title: "NookNest — Hotel Booking",
      image: "nooknest.png",
      categories: ["Node.js", "Express.js", "MongoDB", "EJS", "Bootstrap", "MapBox"],
      fullWidth: true,
      link: "https://nooknest.onrender.com",
      repo: "https://github.com/smith-bimal/NookNest"
    }
  ];

  return (
    <section id="portfolio" className="lg:py-20 py-16">
      <div>
        <div className="mb-12">
          <h4 className={`flex items-center ${themeColors.text} font-medium text-sm mb-4 animate-fadeIn border rounded-full w-fit px-2 py-0.5`}>
            <LayoutList className="w-4 mr-2" /> Portfolio
          </h4>
          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className={themeColors.text}>Projects</span>
          </h2>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {projects.map(project => (
            <article key={project.id} className={`rounded-2xl overflow-hidden border border-white/15 bg-white/5 ${project.fullWidth ? 'md:col-span-full' : ''}`}>
              <a href={project.link} aria-label={`Open ${project.title} demo`}>
                <img src={project.image} alt="" loading="lazy" className="aspect-video object-cover object-top w-full" />
              </a>
              <div className="p-6">
                <h3 className="text-2xl font-semibold">{project.title}</h3>
                {project.summary && <p className="mt-3 text-neutral-300">{project.summary}</p>}
                <p className="text-sm my-4 text-neutral-400">{project.categories.join(' · ')}</p>
                <div className="flex gap-5 flex-wrap underline underline-offset-4">
                  <a className={themeColors.text} href={project.link}>Live demo ↗</a>
                  <a href={project.repo}>View code ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <a className="mt-8 inline-block underline" href="https://github.com/smith-bimal?tab=repositories">More projects on GitHub ↗</a>
      </div>
    </section>
  );
};

export default Portfolio;
