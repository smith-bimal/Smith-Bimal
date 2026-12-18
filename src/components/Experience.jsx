import { useTheme } from '../context/ThemeContext';

const roles = [
  {
    company: 'edumerge', title: 'Software Engineer', period: 'Apr 2026 – Present', city: 'Bengaluru',
    work: 'I develop college ERP workflows for registration, eligibility, hall tickets, attendance and results. I also work on role-based approvals, audit histories and the connections between admission forms, fees and receipts.',
    tools: 'React.js · PHP · MySQL'
  },
  {
    company: 'Do Dash', title: 'SDE-1 (Backend)', period: 'Jun 2025 – Apr 2026', city: 'Hyderabad',
    work: 'As the sole developer in a three-person team, I maintained four mobile apps and web interfaces backed by shared APIs. I integrated Razorpay, synchronised delivery updates with Socket.IO and managed AWS deployments.',
    tools: 'React Native · React.js · Node.js · Express.js · MongoDB · AWS'
  },
  {
    company: 'Xohani Solutions (Blacklog India) Pvt. Ltd.', title: 'Junior Software Engineer (Backend)', period: 'Mar 2025 – Jun 2025', city: 'Delhi'
  },
  {
    company: 'Concentrix', title: 'Associate Developer', period: 'May 2022 – Sep 2023', city: 'Bengaluru',
    work: 'I built reusable React components and page layouts across multiple projects, implemented client-side navigation and connected interfaces to backend APIs.',
    tools: 'React.js · Tailwind CSS · React Router · Axios'
  },
  {
    company: 'Lenovo India', title: 'Technical Support Engineer', period: 'Sep 2020 – Feb 2022', city: 'Bengaluru',
    work: 'I helped customers describe technical issues, work through troubleshooting steps and verify the outcome.'
  }
];

export default function Experience() {
  const { themeColors } = useTheme();
  return (
    <ol className="mb-14 border-l border-neutral-700">
      {roles.map(({ company, title, period, city, work, tools }) => (
        <li key={company} className="relative pl-6 pb-10 last:pb-0">
          <span className={`absolute -left-1.5 top-1.5 size-3 rounded-full ${themeColors.bg}`} />
          <p className={`text-sm ${themeColors.text}`}>{period} · {city}</p>
          <h3 className="text-2xl font-semibold mt-2">{company}</h3>
          <p className="text-lg">{title}</p>
          {work && <p className="mt-3 text-neutral-300">{work}</p>}
          {tools && <p className="mt-3 text-sm text-neutral-400">{tools}</p>}
        </li>
      ))}
    </ol>
  );
}
