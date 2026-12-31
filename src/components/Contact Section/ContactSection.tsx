import { motion } from "motion/react";
import { socialLinks } from "./ContactData";

export default function ContactSection() {
    return (
        <section id="Contact" className="flex w-full flex-col px-4 font-seif sm:px-6 lg:px-0">
            <motion.h2
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
                className="mt-5 text-2xl font-bold text-white sm:text-3xl lg:ml-5 lg:text-4xl"
            >
                LET&apos;S BUILD THE FUTURE TOGETHER
            </motion.h2>
            <div className="flex flex-col items-start justify-between gap-8 py-10 sm:py-14 lg:flex-row lg:items-center lg:gap-2 lg:py-20">
                <div className="flex flex-col gap-2">
                    <motion.p
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 0.75, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
                        className="text-sm uppercase tracking-[0.2em] text-white/75 sm:text-base sm:tracking-[0.3em] lg:ml-5 lg:text-lg"
                    >
                        Seif Ahmad
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1, ease: "easeOut", delay: 1 }}
                        className="font-sans text-2xl font-bold tracking-tight text-gray-400 sm:text-3xl lg:ml-5 lg:text-4xl"
                    >
                        Full-Stack Software Engineer
                    </motion.h2>
                </div>
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
                    className="flex flex-wrap gap-6 sm:gap-8 lg:mr-5 lg:gap-13"
                >
                    {socialLinks.map((link) => {
                        const isExternal = link.url.startsWith("http")
                        return (
                            <a
                                key={link.name}
                                href={link.url}
                                target={isExternal ? "_blank" : undefined}
                                rel={isExternal ? "noopener noreferrer" : undefined}
                                className="group relative font-sans text-lg font-bold tracking-tight text-white/60 transition-all duration-500 hover:text-white sm:text-xl lg:text-2xl"
                            >
                                <span
                                    className="absolute -bottom-2 left-0 h-[2px] w-0 bg-white transition-all duration-500 group-hover:w-full"
                                    style={{ backgroundColor: link.color, boxShadow: `0 0 10px ${link.color}` }}
                                />
                                {link.name}
                            </a>
                        )
                    })}
                </motion.div>
            </div>
        </section>
    );
}
