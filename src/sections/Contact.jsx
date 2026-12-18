import { useTheme } from '../context/ThemeContext';

export default function Contact() {
  const { themeColors } = useTheme();
  return (
    <section id="contact" className="py-16 lg:py-20 ">
      <h2 className={`text-4xl mb-6 ${themeColors.text}`}>Get in touch</h2>
      <p className="text-lg text-neutral-300 mb-6">For engineering roles, project enquiries or a conversation about my work, email me or connect on LinkedIn.</p>
      <div className="flex flex-wrap gap-6 underline underline-offset-4">
        <a href="mailto:gbbeemal@gmail.com">gbbeemal@gmail.com</a>
        <a href="https://www.linkedin.com/in/gbbeemal/">LinkedIn ↗</a>
        <a href="https://github.com/smith-bimal">GitHub ↗</a>
      </div>
    </section>
  );
}
