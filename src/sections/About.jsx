import { User } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const About = () => {
  const { themeColors } = useTheme();

  return (
    <section id="about" className="lg:py-20 py-16">
      <div className="max-w-4xl">
        <div className="mb-6">
          <h4 className={`flex items-center ${themeColors.text} font-medium text-sm mb-4 animate-fadeIn border rounded-full w-fit px-2 py-0.5`}>
            <User className="w-4 mr-2" /> About
          </h4>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Every great solution begins with<br />
            an even <span className={themeColors.text}>better codebase</span>
          </h2>
        </div>

        <p className="text-neutral-300 text-lg">
          I’m Golak, also known as Smith. I started in technical support at Lenovo, then moved into frontend development at Concentrix, where I built React interfaces and connected them to backend APIs.
          <br /><br />
          At Do Dash, I was the sole developer on a three-person team. I maintained four mobile apps, developed shared Node.js services, integrated Razorpay payments and used Socket.IO to keep delivery updates in sync.
          <br /><br />
          Today I work on college ERP software at edumerge. I translate academic rules into workflows for registration, eligibility, attendance and results. I also work on admission forms, fee collection and receipts using React.js, PHP and MySQL.
        </p>
      </div>
    </section>
  );
};

export default About;
