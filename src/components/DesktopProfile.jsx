import { Github, Instagram, Linkedin, Mail, Youtube } from "lucide-react";

const DesktopProfile = ({ themeColors }) => {
    return (
        <div className="relative top-8 max-w-sm lg:max-h-[94dvh] lg:overflow-y-auto lg:fixed left-1/2 -translate-x-1/2 lg:top-1/2 2xl:left-18 xl:left-12 lg:left-8 lg:-translate-y-1/2 lg:translate-x-0 lg:w-[21rem] 2xl:w-[24rem] rounded-3xl bg-transparent backdrop-blur-sm border border-neutral-700 z-10">
            <div className="flex flex-col h-full 2xl:p-12 xl:p-10 p-8">
                <div className="">
                    <div className="flex items-center justify-between text-right mb-8">
                        <img src="logo.png" alt="Logo" className="h-10" />
                        <span className="text-sm">Full-Stack<br />Software Engineer</span>
                    </div>

                    <img src="profile.jpg" alt="Golak B. Bemal" className="w-full aspect-square object-cover mx-auto rounded-lg mb-6" />

                    <div className="space-y-2 text-center">
                        <h3 className="break-all"><a href="mailto:gbbeemal@gmail.com">gbbeemal@gmail.com</a></h3>
                        <h3 className="text-xl">Bengaluru, India</h3>
                    </div>
                </div>

                <div className="">
                    <p className="text-center text-neutral-500 text-sm mt-6">© {new Date().getFullYear()} Golak B. Bemal. All Rights Reserved</p>
                    <div className="flex justify-center gap-2 flex-wrap my-8">
                        <a aria-label="LinkedIn" href="https://www.linkedin.com/in/gbbeemal/" className={`h-12 w-12 rounded-full flex items-center justify-center border-2 border-neutral-600 hover:${themeColors.border} transition-colors hover:${themeColors.text}`}>
                            <Linkedin className={`text-neutral-400 w-5 transition-colors`} />
                        </a>
                        <a aria-label="GitHub" href="https://github.com/smith-bimal" className={`h-12 w-12 rounded-full flex items-center justify-center border-2 border-neutral-600 hover:${themeColors.border} transition-colors hover:${themeColors.text}`}>
                            <Github className={`text-neutral-400 w-5 transition-colors`} />
                        </a>
                        <a aria-label="Instagram" href="https://www.instagram.com/iamsmithbimal/" className={`h-12 w-12 rounded-full flex items-center justify-center border-2 border-neutral-600 hover:${themeColors.border} transition-colors hover:${themeColors.text}`}>
                            <Instagram className={`text-neutral-400 w-5 transition-colors`} />
                        </a>
                        <a aria-label="YouTube" href="https://www.youtube.com/smithbimal" className={`h-12 w-12 rounded-full flex items-center justify-center border-2 border-neutral-600 hover:${themeColors.border} transition-colors hover:${themeColors.text}`}>
                            <Youtube className={`text-neutral-400 w-5 transition-colors`} />
                        </a>
                    </div>

                    <a href="#contact" className={`flex items-center justify-center ${themeColors.bg} border-2 ${themeColors.border} text-black font-semibold hover:brightness-110 py-3 px-6 rounded-full transition-all`}>
                        <Mail className="w-5 mr-2"/> Get in touch
                    </a>

                </div>
            </div>
        </div>
    );
};

export default DesktopProfile;
