import { backgrounds } from './backgrounds';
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


const ThemeConfigPanel = ({ open, setConfigOpen, background, setBackground }) => {
    const { currentTheme: theme, themeColors: palette, setCurrentTheme } = useTheme();

    const choose = value => {
        localStorage.setItem('portfolio-background', value);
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
            <div className="p-6 sm:p-10 pt-20 sm:pt-20 lg:px-20 transition-all">
                <h2 className="text-3xl font-light mb-8">Configuration</h2>
                <div className="mb-8">
                    <div className="text-xs font-semibold mb-4 text-neutral-400">COLORS</div>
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
                    <div className="text-xs font-semibold mb-4 text-neutral-400">BACKGROUNDS</div>
                    <div className="grid grid-cols-3 gap-3 sm:gap-5">
                        {backgrounds.map(({ id, name, clip }) => (
                            <button type="button" key={id} aria-pressed={id === background}
                                className="cursor-pointer text-sm text-left text-neutral-300 hover:text-white aria-pressed:text-white"
                                onClick={() => choose(id)}>
                                <span className={`block aspect-video overflow-hidden rounded-lg border mb-2 ${palette.text} ${clip ? 'motion-tint' : 'bg-black'} ${id === background ? 'border-white ring-1 ring-white' : 'border-neutral-700'}`}>
                                    {clip && open && <img src={`/motion/${id}.jpg`} alt="" className="size-full object-cover" />}
                                    {!clip && <span className={`block size-full preview-${id}`} />}
                                </span>
                                {name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ThemeConfigPanel;
