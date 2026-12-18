import { useTheme } from '../context/ThemeContext';

export default function About() {
  const { themeColors } = useTheme();
  return (
    <section id="about" className="py-16 lg:py-20 ">
      <h2 className={`text-4xl mb-6 ${themeColors.text}`}>About me</h2>
      <div className="space-y-5 text-lg text-neutral-300">
        <p>I’m Golak, also known as Smith. I started in technical support, moved into React development at Concentrix and now work across interfaces, APIs and databases.</p>
        <p>At edumerge, I work through questions like how to show a student’s backlog papers when two semesters share the same exam. The answer affects the registration form, the records we query and the results the college can publish.</p>
        <p>Outside work, I build independent projects and write about engineering, product decisions and content creation.</p>
      </div>
    </section>
  );
}
