import aboutPortrait from './Images/about-portrait.webp'

interface AboutMeData {
    id: number
    img: string
    content: string
    name: string
}

export const AboutMeData: AboutMeData[] = [
    {
        id: 0,
        img: aboutPortrait,
        content: "I'm a Full-Stack Software Engineer based in Alexandria, Egypt, focused on building responsive React and Next.js interfaces and Node.js/Express REST APIs backed by MongoDB. Recent work includes Vesper, a full-stack social platform with cookie-based JWT authentication and real-time Socket.IO notifications, and a role-based coaching platform with exercise, program, and progress management. I care about complete features: typed front ends, secure authentication, REST APIs, and clear documentation. I'm open to junior Front-End and Full-Stack Software Engineer opportunities.",
        name: 'Seif Ahmad',
    },
]
