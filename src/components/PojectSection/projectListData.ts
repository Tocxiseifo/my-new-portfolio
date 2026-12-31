import vesperImage from './Images/vesper.webp'
import coachingImage from './Images/coaching.webp'
import shoplyImage from './Images/shoply.webp'
import commerceImage from './Images/commerce.webp'

export interface ProjectLink {
    label: string
    url: string
}

export interface Project {
    id: number
    title: string
    description: string
    techStack: string[]
    image: string
    imageAlt: string
    links: ProjectLink[]
}

export const ProjectLists: Project[] = [
    {
        id: 0,
        title: 'Vesper — Full-Stack Social Platform',
        description: 'A social platform with a Next.js App Router frontend and an Express 5 API. Features cookie-based JWT authentication, profiles, posts, comments, likes, follows, and real-time Socket.IO notifications.',
        techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Express 5', 'MongoDB', 'Socket.IO'],
        image: vesperImage,
        imageAlt: 'Vesper social platform home feed',
        links: [
            { label: 'Live Demo', url: 'https://vesper-phi-five.vercel.app/' },
            { label: 'Frontend', url: 'https://github.com/Tocxiseifo/vesper' },
            { label: 'API', url: 'https://github.com/Tocxiseifo/vesper-api' },
        ],
    },
    {
        id: 1,
        title: 'Online Coaching Platform',
        description: 'A role-based coaching platform for coaches and trainees with an exercise library, training programs, workout progress logging, and subscription tracking. The live demo is public; the source is private.',
        techStack: ['React 19', 'TypeScript', 'Vite', 'Express 5', 'MongoDB', 'Mongoose', 'JWT'],
        image: coachingImage,
        imageAlt: 'Online Coaching Platform landing page',
        links: [
            { label: 'Live Demo', url: 'https://yahia-online-coaching-application-f.vercel.app/' },
        ],
    },
    {
        id: 2,
        title: 'Shoply — E-Commerce Storefront',
        description: 'A responsive storefront that fetches products from the Fake Store API and supports product listings, details, new arrivals, favorites, and a cart with quantity controls. Cart, favorites, and demo login state live in the browser.',
        techStack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Material UI', 'Axios', 'React Router'],
        image: shoplyImage,
        imageAlt: 'Shoply e-commerce storefront home page',
        links: [
            { label: 'Live Demo', url: 'https://e-commerce-sigma-snowy.vercel.app/' },
            { label: 'Code', url: 'https://github.com/Tocxiseifo/shoply' },
        ],
    },
    {
        id: 3,
        title: 'Commerce — Full-Stack E-Commerce',
        description: 'A Next.js storefront backed by an Express 5 and MongoDB API with JWT authentication, product, cart, and order endpoints. The frontend reads its API URL from an environment variable. Both apps run locally and are not deployed yet.',
        techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Express 5', 'MongoDB', 'Mongoose', 'JWT'],
        image: commerceImage,
        imageAlt: 'Commerce Web storefront home page',
        links: [
            { label: 'Frontend', url: 'https://github.com/Tocxiseifo/commerce-web' },
            { label: 'API', url: 'https://github.com/Tocxiseifo/commerce-api' },
        ],
    },
]
