import { motion, useScroll } from "motion/react"
import DrawerS from "./Drawer"

const NavBarList = [
    {
        id: '#home',
        text: 'Home',
    },
    {
        id: '#Projects',
        text: 'Projects',
    },
    {
        id: '#skills',
        text: 'Skills',
    },
    {
        id: '#About',
        text: 'About Me',
    },
    {
        id: '#Contact',
        text: 'Contact',
    },
]

export default function NavBar() {
    const { scrollYProgress } = useScroll()
    const HoverStyle = "text-main-color font-seif text-[22px] cursor relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 gap-15  after:w-full after:h-[3px] after:bg-black  after:scale-x-0 after:transition-transform after:duration-300  hover:after:scale-x-100 after:origin-left cursor-pointer mt-10"
    return (
        <>
            <motion.nav
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                aria-label="Primary navigation"
                className="fixed top-0 z-50 hidden h-18 w-full flex-col items-center justify-center gap-5 bg-white text-center font-seif md:flex"
            >
                <div className="flex items-center justify-center gap-8 text-center">
                    {NavBarList.map((nav, index) => (
                        <motion.a
                            href={nav.id}
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.1 }}
                            className={HoverStyle}
                            key={nav.id}
                        >
                            {nav.text}
                        </motion.a>
                    ))}
                </div>
                <motion.span style={{ scaleX: scrollYProgress, originX: 0 }} className="relative bottom-2.5 w-full border-2"></motion.span>
            </motion.nav>
            <div className="flex md:hidden">
                <DrawerS />
            </div>
        </>
    )
}
