import { motion } from "motion/react";
import { skillsData } from "./SkillsData";

const additionalSkills = [
    "Next.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "Socket.IO",
    "JWT",
    "React Hook Form",
    "Zod",
    "Git",
    "GitHub",
    "Vercel",
];

export default function MySkillsSection() {
    return (
        <motion.section
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            id="skills"
            className="w-full bg-main-color px-4 py-16 font-seif sm:px-6 sm:py-20 lg:px-10 lg:py-28"
        >
            <div className="mx-auto w-full max-w-[1280px]">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">Toolkit</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">Skills</h2>

                <div className="mt-10 flex flex-wrap justify-center gap-8 xl:gap-12">
                    {skillsData.map((skill, index) => (
                        <motion.div
                            key={skill.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
                            className={skill.style}
                        >
                            <img src={skill.img} alt="" loading="lazy" className="w-24 sm:w-28 lg:w-35" />
                            <span className="font-seif text-base text-white sm:text-lg lg:text-[20px]">{skill.text}</span>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 flex flex-wrap justify-center gap-3">
                    {additionalSkills.map((skill) => (
                        <span
                            key={skill}
                            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 font-sans text-sm text-white/80"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}
