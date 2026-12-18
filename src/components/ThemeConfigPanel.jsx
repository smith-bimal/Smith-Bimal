import { useTheme } from "../context/ThemeContext";

const themeColors = [
    { name: "green", class: "bg-green-400", value: "green" },
    { name: "darkYellow", class: "bg-yellow-600", value: "darkYellow" },
    { name: "orange", class: "bg-orange-500", value: "orange" },
    { name: "sky", class: "bg-sky-400", value: "sky" },
    { name: "gray", class: "bg-gray-400", value: "gray" },
    { name: "blue", class: "bg-blue-600", value: "blue" },
    { name: "red", class: "bg-red-500", value: "red" },
    { name: "pink", class: "bg-pink-500", value: "pink" },
    { name: "violet", class: "bg-violet-500", value: "violet" },
];

const backgrounds = [
    ['liquid', 'Soft Liquid'],
    ['globe', 'Earth Lines Sphere'],
    ['orb', '3D Abstract Ball'],
    ['waves', 'Water Waves'],
    ['strings', 'Simple Strings'],
    ['solid', 'Solid Color'],
    ['video', 'Liquids Wavy · original video (13 MB)'],
];

const ThemeConfigPanel = ({ open, setConfigOpen, background, setBackground }) => {
    const { currentTheme: theme, setCurrentTheme } = useTheme();

    const choose = value => {
        // Require an explicit video request on each visit.
        localStorage.setItem('portfolio-background', value === 'video' ? 'liquid' : value);
        setBackground(value);
        setConfigOpen(false);
    };

    const handleThemeChange = (color) => {
        localStorage.setItem("theme", color);
        setCurrentTheme(color);
        setConfigOpen(false);
    }

    return (
        <div
            inert={!open} className={`overflow-y-auto fixed top-0 right-0 h-full w-full md:w-3xl bg-neutral-900 z-50 transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
            style={{ maxWidth: "100vw" }}
        >
            <div className="p-10 pt-20 lg:p-30 transition-all">
                <h2 className="text-3xl font-light mb-10 lg:mb-16">Configuration</h2>
                <div className="mb-16 lg:mb-20">
                    <div className="text-xs font-semibold mb-4 lg:mb-10 text-neutral-400">COLORS</div>
                    <div className="flex gap-5 mb-8 flex-wrap">
                        {themeColors.map((color) => (
                            <button
                                key={color.value}
                                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${theme === color.value ? "border-white scale-110" : "border-transparent"} ${color.class} hover:scale-110 cursor-pointer`}
                                onClick={() => handleThemeChange(color.value)}
                                aria-pressed={theme === color.value} aria-label={color.name}
                            >
                                {theme === color.value && (
                                    <span className="block w-3 h-3 rounded-full border-2 border-white bg-white bg-opacity-30 cursor-pointer" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <div className="text-xs font-semibold mb-4 lg:mb-10 text-neutral-400">BACKGROUNDS</div>
                    <div className="flex flex-wrap gap-x-8 gap-y-5">
                        {backgrounds.map(([value, name]) => (
                            <button type="button" key={value} aria-pressed={value === background}
                                className={`text-sm cursor-pointer hover:underline underline-offset-4 ${value === background ? 'underline font-semibold' : 'text-neutral-300'}`}
                                onClick={() => choose(value)}>
                                {name}
                            </button>
                        ))}
                    </div>
                    <p className="mt-6 text-xs text-neutral-400">Video plays for this visit only. Reduced motion and data saver use a still background.</p>
                </div>
            </div>
        </div>
    );
};

export default ThemeConfigPanel;
