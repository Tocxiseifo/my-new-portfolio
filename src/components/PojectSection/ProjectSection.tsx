import { motion, AnimatePresence } from "motion/react"
import { ProjectLists } from "./projectListData"
import { useState } from "react"
import useMouseTracker from "../../Hooks/useMouse"

export default function ProjectSection() {
    const [activeId, setActiveId] = useState<number | null>(null)
    const { x, y } = useMouseTracker()
    const activeProject = ProjectLists.find((project) => project.id === activeId) ?? null

    const previewStyle =
        activeProject && x !== null && y !== null
            ? {
                left: Math.min(x + 24, Math.max(16, window.innerWidth - 564)),
                top: Math.min(y + 24, Math.max(16, window.innerHeight - 344)),
            }
            : undefined

    return (
        <section id="Projects" className="relative w-full bg-white text-main-color font-seif px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28">
            <div className="mx-auto w-full max-w-[1280px]">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Selected work</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">Projects</h2>
                </motion.div>

                <div className="mt-10">
                    {ProjectLists.map((project, index) => (
                        <motion.article
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.12 }}
                            onMouseEnter={() => setActiveId(project.id)}
                            onMouseLeave={() => setActiveId(null)}
                            className="group relative overflow-hidden border-t border-black/15 last:border-b"
                        >
                            <span
                                aria-hidden="true"
                                className="absolute inset-0 z-0 translate-y-full bg-black transition-transform duration-500 group-hover:translate-y-0"
                            />
                            <div className="relative z-10 flex flex-col gap-5 px-2 py-8 transition-colors duration-500 group-hover:text-white sm:px-4 lg:flex-row lg:items-start lg:justify-between lg:gap-10 lg:py-10">
                                <div className="max-w-3xl">
                                    <h3 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                                        {project.title}
                                    </h3>
                                    <p className="mt-3 font-sans text-sm leading-relaxed text-gray-600 transition-colors duration-500 group-hover:text-gray-300 sm:text-base">
                                        {project.description}
                                    </p>
                                    <p className="mt-3 font-sans text-xs font-medium text-gray-500 transition-colors duration-500 group-hover:text-gray-400 sm:text-sm">
                                        {project.techStack.join("  ·  ")}
                                    </p>
                                </div>

                                <div className="flex shrink-0 flex-wrap gap-3">
                                    {project.links.map((link) => (
                                        <a
                                            key={link.url}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="rounded-full border border-current px-4 py-2 font-sans text-sm font-semibold transition-colors duration-300 hover:bg-black hover:text-white group-hover:hover:bg-white group-hover:hover:text-black"
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {activeProject && (
                    <motion.div
                        key={activeProject.id}
                        initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.92, rotate: -2 }}
                        transition={{ type: "spring", stiffness: 180, damping: 20 }}
                        style={previewStyle}
                        className="pointer-events-none fixed z-50 hidden h-[320px] w-[540px] overflow-hidden rounded-2xl border border-white/20 shadow-2xl xl:block"
                    >
                        <img
                            src={activeProject.image}
                            alt={activeProject.imageAlt}
                            className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
