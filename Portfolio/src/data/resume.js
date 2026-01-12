import { MapPin, Phone, Mail } from 'lucide-react';

export const profile = {
    name: "MUHAMMAD USAID",
    title: "TRAINER | WEB DEVELOPER",
    contact: [
        { icon: Phone, text: "+923242069379", href: "tel:+923242069379" },
        { icon: Mail, text: "usaidamin21@gmail.com", href: "mailto:usaidamin21@gmail.com" },
        { icon: MapPin, text: "Fawara Chowk, Garden West, Karachi", href: "#" }
    ]
};

export const aboutMe = "I am a passionate Web Developer and Trainer on a mission to bridge the gap between complex code and creative solutions. With a strong command of the MERN stack and Front-End technologies, I don't just build websites; I craft immersive digital experiences.\n\nMy journey is defined by a dual love for development and mentorship—empowering the next generation of developers while constantly pushing the boundaries of what web technology can achieve. Whether I'm debugging a complex React component or guiding a student through their first line of code, my goal remains the same: to deliver excellence and inspire innovation.";

export const education = [
    {
        period: "2022 - In Progress (7th Semester)",
        institution: "FEDERAL URDU UNIVERSITY KARACHI",
        degree: "Bachelor's In Computer Science"
    },
    {
        period: "2018 - 2020",
        institution: "BOARD OF INTERMEDIATE KARACHI",
        degree: "Intermediate In Computer Science"
    },
    {
        period: "2016 - 2018",
        institution: "BOARD OF SECONDARY EDUCATION, KARACHI",
        degree: "Matric In Computer Science"
    }
];

export const experience = [
    {
        title: "Teaching Assistant Intern",
        company: "APTECH - MSG",
        period: "AUGUST 2024 - MARCH 2025",
        points: [
            "Assisted instructors in delivering programming and IT courses.",
            "Provided support to students by clarifying concepts and troubleshooting coding issues.",
            "Helped in preparing learning materials, assignments, and assessments.",
            "Managed classroom activities and facilitated group discussions.",
            "Gained hands-on experience in educational technology and curriculum support."
        ]
    },
    {
        title: "Office Assistant",
        company: "SHAHJEE BROTHERS & CO",
        period: "2022 - 2024",
        points: [
            "Managed daily administrative tasks, including filing, data entry, and document handling.",
            "Maintained records, organized paperwork, and supported office operations.",
            "Developed organizational and multitasking skills in a professional environment."
        ]
    },
    {
        title: "Booker & Supplier at Pfizer",
        company: "MEDICINE COMPANY",
        period: "2018 - 2021",
        points: [
            "Managed inventory booking and supply coordination to ensure timely product delivery.",
            "Processed orders, maintained records, and tracked shipments efficiently.",
            "Coordinated with suppliers and distributors to streamline operations."
        ]
    }
];

export const skills = [
    {
        category: "Front End Developer",
        items: ["HTML", "CSS", "Bootstrap", "JS", "JQuery"]
    },
    {
        category: "Mern Stack Developer",
        items: ["React JS", "Mongo DB", "Node JS", "MUI", "Tailwind CSS"]
    },
    {
        category: "Databases",
        items: ["MySQL", "Firebase", "Supabase"]
    }
];

export const technologies = [
    { name: "Weather App" },
    { name: "Todo App" },
    { name: "OLX App" },
    { name: "Blogging App" }
];
