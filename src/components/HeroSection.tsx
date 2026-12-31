import portraitImg from '../assets/images/portrait.webp';
import stylizedPortraitImg from '../assets/images/portrait-stylized.webp';
import { motion } from 'motion/react';

export default function HeroSection() {
    const glitchVariants = {
        hover: {
            x: [0, -5, 5, -2, 2, 0],
            y: [0, 2, -2, 3, -3, 0],
            filter: [
                "contrast(100%) brightness(100%)",
                "contrast(200%) brightness(150%)",
                "contrast(150%) brightness(80%)",
                "contrast(100%) brightness(100%)",
            ],
            transition: {
                duration: 0.3,
                repeat: Infinity,
                repeatType: "mirror" as const,
            },
        },
    };

    return (
        <section id="home" className="relative flex h-150 items-center justify-center overflow-hidden bg-[#050505] px-4 font-seif sm:px-6 lg:mt-25 lg:h-130 lg:px-0 2xl:h-225">
            <motion.h1
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                className="absolute select-none text-[16vw] font-black uppercase text-white/5 font-seif"
            >
                Seif Ahmad
            </motion.h1>

            <motion.div
                initial={{ opacity: 0, y: -100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
                className="group relative z-10 h-[390px] w-[260px] cursor-pointer sm:h-[480px] sm:w-[320px] lg:h-[600px] lg:w-[400px]"
            >
                <motion.div
                    className="absolute inset-0 z-20"
                    variants={glitchVariants}
                    whileHover="hover"
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.4 }}
                >
                    <img
                        src={portraitImg}
                        alt="Portrait of Seif Ahmad"
                        className="h-full w-full rounded-lg object-cover transition-opacity duration-200 group-hover:opacity-0"
                    />
                </motion.div>

                <motion.div
                    className="absolute inset-0 z-10"
                    variants={glitchVariants}
                    whileHover="hover"
                >
                    <img
                        src={stylizedPortraitImg}
                        alt="Stylized dark portrait artwork"
                        className="h-full w-full scale-105 rounded-lg object-cover opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    />
                </motion.div>

                <div className="pointer-events-none absolute inset-0 z-30 bg-linear-to-t from-black/80 to-transparent" />
            </motion.div>

            <div className="absolute bottom-8 left-4 z-40 text-white sm:bottom-12 sm:left-6 lg:bottom-20 lg:left-10">
                <motion.p
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 0.75, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.4 }}
                    className="text-xs uppercase tracking-[0.2em] sm:text-sm sm:tracking-[0.25em] lg:tracking-[0.3em]"
                >
                    Seif Ahmad
                </motion.p>
                <motion.h2
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.8 }}
                    className="text-2xl font-bold tracking-tighter sm:text-3xl lg:text-4xl"
                >
                    Full-Stack Software Engineer
                </motion.h2>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 1 }}
                    className="mt-5 flex flex-wrap gap-3"
                >
                    <a
                        href="#Projects"
                        className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-gray-200"
                    >
                        View Projects
                    </a>
                    <a
                        href="https://github.com/Tocxiseifo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                        GitHub
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
