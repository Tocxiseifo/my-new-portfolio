import { motion } from "motion/react"
import { AboutMeData } from "./AboutMeData"

export default function AboutMeSection() {
    return (
        <section id="About" className="w-full bg-white px-4 py-16 font-seif sm:px-6 sm:py-20 lg:px-10 lg:py-28">
            <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-10 lg:gap-14">
            {AboutMeData.map((data) => (
                <div key={data.id} className="flex w-full flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="flex w-full max-w-[420px] shrink-0 flex-col items-center gap-4 lg:w-[380px]"
                    >
                        <img
                            src={data.img}
                            alt={`${data.name} portrait`}
                            loading="lazy"
                            className="h-[360px] w-full rounded-2xl object-cover sm:h-[440px] lg:h-[500px]"
                        />
                        <span className="text-2xl text-gray-600 sm:text-3xl">{data.name}</span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
                        className="min-w-0 flex-1"
                    >
                        <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">About me</p>
                        <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-main-color sm:text-4xl">
                            Full-Stack Software Engineer
                        </h2>
                        <p className="mt-5 font-sans text-base leading-relaxed text-gray-700 sm:text-lg">
                            {data.content}
                        </p>
                    </motion.div>
                </div>
            ))}
            </div>
        </section>
    )
}
