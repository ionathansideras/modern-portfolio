import BookingWebSite from "../assets/bookingWebSite.webp";
import normaSofa from "../assets/normaSofa.webp";
import mui from "../assets/mui.svg";
import react from "../assets/re.svg";
import ts from "../assets/ts.svg";
import next from "../assets/next.svg";
import mysql from "../assets/mysql.svg";
import js from "../assets/js.svg";
import brainwave from "../assets/brainwave.webp";
import tw from "../assets/tail.svg";
import vite from "../assets/vite.svg";
import iphone from "../assets/iphone.webp";
import gsap from "../assets/gsap.svg";
import three from "../assets/three.svg";
import car from "../assets/3dcar.webp";
import scss from "../assets/scss.svg";
import videocall from "../assets/videocall.webp";
import firebase from "../assets/firebase.svg";
import monmariage from "../assets/monmariage.webp";
import hostinger from "../assets/hostinger.svg";
import wordpress from "../assets/wordpress.svg";
import webrtc from "../assets/webrtc.svg";
import code from "../assets/code.svg";
import link from "../assets/link.svg";
import git from "../assets/git.svg";
import redux from "../assets/redux.svg";
import html from "../assets/html.svg";
import css from "../assets/css.svg";
import gamingsite from "../assets/gamingsite.webp";
// import supabase from "../assets/supabase-icon.svg";
// import cyberAlley from "../assets/cyber-alley.png";
import vinted from "../assets/vinted.webp";
import threeDeers from "../assets/threedeers.webp";

export const links = [
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
];

export const heroContent = {
    title: "Full-Stack Developer",
    main: "Building Powerful Web Applications & Immersive 3D Experiences",
    description:
        "Hey, I'm Ionathan! I build modern web applications from frontend to backend, with a special love for interactive 3D, creative development, and pushing the boundaries of what's possible on the web.",
};

export const projects = [
    {
        img: BookingWebSite,
        title: "Fullstack Booking Web App",
        description:
            "A full-stack booking web app with an admin panel, built using Next.js, MySQL, rate limiter, email system and MUI as a design system. It allows users to book accommodations and manage their bookings.",
        codebaseUrl: "https://github.com/ionathansideras/bookingsite/tree/main",
        liveUrl: "https://airpnp.ionathansideras.com/",
        techStack: [
            { icon: next, name: "Next.js" },
            { icon: react, name: "React" },
            { icon: mysql, name: "MySQL" },
            { icon: mui, name: "MUI" },
        ],
    },
    {
        img: normaSofa,
        title: "Interactive 3D Furniture Configurator",
        description:
            "A feature-rich 3D product configurator that lets users create countless modular sofa combinations, visualize dimensions in real time, and explore dynamic pricing across multiple currencies. Includes localization, PDF installation guides, and performance optimizations for smooth 3D rendering even on low-end devices.",
        liveUrl: "https://configurator.ionathansideras.com/",
        techStack: [
            { icon: next, name: "Next.js" },
            { icon: react, name: "React" },
            { icon: ts, name: "TypeScript" },
            { icon: three, name: "Three.js" },
        ],
    },
    // {
    //     img: cyberAlley,
    //     title: "Fullstack Event Web App",
    //     description:
    //         "Cyber Alley is a community-driven platform for developers to discover, host, and join tech events. Connect, learn, and build the future together—organize meetups, join workshops, and collaborate with innovators worldwide.",
    //     codebaseUrl: "https://github.com/ionathansideras/cyber-alley",
    //     liveUrl: "https://cyber-alley-ten.vercel.app/",
    //     techStack: [
    //         { icon: next, name: "Next.js" },
    //         { icon: supabase, name: "Supabase" },
    //         { icon: ts, name: "Typescript" },
    //         { icon: react, name: "React" },
    //     ],
    // },
    {
        img: gamingsite,
        title: "Zentry Landing page",
        description:
            "A fully modern, highly animated, and interactive landing page experience. Click the music button in the top right, scroll, and immerse yourself in the magic of gaming.",
        codebaseUrl: "https://github.com/ionathansideras/game-landing-page",
        liveUrl: "https://zentry.ionathansideras.com/",
        techStack: [
            { icon: vite, name: "Vite" },
            { icon: react, name: "React" },
            { icon: ts, name: "Typescript" },
            { icon: tw, name: "Tailwind CSS" },
        ],
    },

    {
        img: iphone,
        title: "iPhone 15 Pro website clone",
        description:
            "A clone of the iPhone 15 Pro website, showcasing the features and specifications of the device. It also includes smooth animations and 3D interactive elements.",
        codebaseUrl: "https://github.com/ionathansideras/3d-iphone-website",
        liveUrl: "https://iphone.ionathansideras.com",
        techStack: [
            { icon: react, name: "React" },
            { icon: tw, name: "Tailwind CSS" },
            { icon: gsap, name: "GSAP" },
            { icon: three, name: "Three.js" },
        ],
    },
    {
        img: brainwave,
        title: "SaaS landing page",
        description:
            "A landing page with a modern design and responsive layout. It showcases the features and benefits of the product, with a focus on user experience.",
        codebaseUrl: "https://github.com/ionathansideras/mindflow",
        liveUrl: "https://mindflow.ionathansideras.com",
        techStack: [
            { icon: vite, name: "Vite" },
            { icon: react, name: "React" },
            { icon: js, name: "JavaScript" },
            { icon: tw, name: "Tailwind CSS" },
        ],
    },
    {
        img: monmariage,
        title: "Freelance Wordpress Website",
        description:
            "A freelance website for a wedding - event planner. It showcases the services and portfolio of the planner, with a focus on user experience and design.",
        codebaseUrl: "",
        liveUrl: "https://monmariageanni.com/",
        techStack: [
            { icon: wordpress, name: "Wordpress" },
            { icon: hostinger, name: "Hostinger" },
        ],
    },
    {
        img: car,
        title: "3D Porsche Configurator",
        description:
            "A 3D car configurator that allows users to customize the Porsche with different colors and features. It uses R3F for the 3D rendering and React for the frontend.",
        codebaseUrl: "https://github.com/ionathansideras/3d-configurator",
        liveUrl: "https://porsche.ionathansideras.com",
        techStack: [
            { icon: vite, name: "Vite" },
            { icon: react, name: "React" },
            { icon: three, name: "Three.js" },
            { icon: scss, name: "SCSS" },
        ],
    },
    {
        img: videocall,
        title: "Video Call App",
        description:
            "A video call app that allows users to make video calls with their friends and family in a P2P style. It uses WebRTC for the video streaming and Firebase for the backend.",
        codebaseUrl: "https://github.com/ionathansideras/videoCall",
        liveUrl: "https://videoChat.ionathansideras.com",
        techStack: [
            { icon: ts, name: "Typescript" },
            { icon: react, name: "React" },
            { icon: firebase, name: "Firebase" },
            { icon: webrtc, name: "WebRTC" },
        ],
    },
];

export const aboutMe = [
    "Full-Stack Developer passionate about building complete, scalable web applications from frontend to backend.",
    "I have a special love for 3D web experiences, interactive interfaces, animations, and creative development.",
    "Always exploring new technologies, improving my tech stack, and experimenting with AI-powered development workflows.",
    "I value clean code, problem-solving, open communication, and building meaningful products through collaboration.",
];

export const experience = [
    {
        title: "Web Engineer",
        description: "I'm currently working at Vinted as a Web Engineer.",
        img: vinted,
        imgClassName: "experience-photo-1",
    },
    {
        title: "Frontend Developer",
        description:
            "I worked at Three Deers for 2 years, where I developed and maintained various innovative projects.",
        img: threeDeers,
        imgClassName: "experience-photo-2",
    },
    {
        title: "Freelance",
        description:
            "I worked on a freelance project for a wedding planner client, using Wordpress.",
        img: code,
        imgClassName: "experience-photo-3",
    },
];

export const techStack = [
    { icon: scss, name: "SCSS" },
    { icon: html, name: "HTML" },
    { icon: css, name: "CSS" },
    { icon: tw, name: "Tailwind CSS" },
    { icon: three, name: "Three.js" },
    { icon: redux, name: "Redux" },
    { icon: react, name: "React" },
    { icon: next, name: "Next.js" },
    { icon: ts, name: "Typescript" },
    { icon: js, name: "JavaScript" },
];

export const socials = [
    {
        icon: git,
        href: "https://github.com/ionathansideras",
        name: "GitHub",
    },
    {
        icon: link,
        href: "https://www.linkedin.com/in/ionathan-sideras-072a60255",
        name: "LinkedIn",
    },
];
