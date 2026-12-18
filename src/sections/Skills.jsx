import { useTheme } from '../context/ThemeContext';

export default function Skills() {
  const { themeColors } = useTheme();
  return (
    <section id="skills" className="py-16 lg:py-20 ">
      <h2 className={`text-4xl mb-8 ${themeColors.text}`}>Technical skills</h2>
      <dl className="divide-y divide-white/15">
        {[
          ['Web & mobile', 'React.js, JavaScript, TypeScript, React Native, Tailwind CSS, React Router'],
          ['Backend', 'Node.js, Express.js, REST APIs, PHP, Socket.IO, Python, Flask'],
          ['Databases', 'MongoDB, MySQL, PostgreSQL'],
          ['Deployment & tools', 'AWS, Git, GitHub, Postman, Figma'],
          ['Integrations', 'Razorpay, Google Maps, Google Generative AI, Axios']
        ].map(([area, tools]) => (
          <div key={area} className="py-5">
            <dt className="font-semibold text-lg">{area}</dt>
            <dd className="mt-2 text-neutral-300">{tools}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
