import { links } from "@/config";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
] as const;

export const gridItems = [
  {
    id: 1,
    title: "About Me",
    description: "I'm Czylle Johanne, an Information Technology student with an interest in web development, application development, and creative design. I enjoy exploring new technologies, turning ideas into functional digital experiences, and continuously improving my skills through hands-on projects. I value creativity, problem-solving, and learning through experience.",
    title2: "Education",
    description2: "Polytechnic University of the Philippines – Sto. Tomas Campus",
    description3: "Bachelor of Science in Information Technology",
    className: "lg:col-span-3 md:col-span-3 md:row-span-1",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/grid.svg",
    spareImg: "",
  },

  {
    id: 4,
    title: "Technical Skills",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "",
  },


] as const;

export const projects = [
  {
    id: 1,
    title: "TanyaAi - Mobile App",
    des: "An AI-powered mobile app for answering questions, providing insights, and assisting with various tasks.",
    img: "/tanyaai.png",
    iconLists: ["/java.svg"],
    link: "https://github.com/fattahmaulana/TanyaAI",
    sourceCode: "https://github.com/fattahmaulana/TanyaAI",
  },
  {
    id: 2,
    title: "Student Graduation Web",
    des: "A student graduation web displays graduation details, student achievements, event schedules, and certificates.",
    img: "/lulus.png",
    iconLists: ["/mysql.svg", "/php.svg", "/laravel.svg"],
    link: "",
    sourceCode: "https://www.behance.net/gallery/222957507/Website-Kelulusan",
  },
  {
    id: 3,
    title: "Semarang City FLS3N Submission and Evaluation Portal",
    des: "A platform for submitting and evaluating student works in the FLS3N (National Student Art Festival and Competition)",
    img: "/fls.png",
    iconLists: ["/mysql.svg", "/php.svg", "/laravel.svg"],
    link: "",
    sourceCode: "https://www.behance.net/gallery/226934973/fls3n-website",
  },
  {
    id: 4,
    title: "Financial Record System for Coffee Shop",
    des: "A system for tracking a coffee shop's income, expenses, and transactions.",
    img: "/cof.png",
    iconLists: ["/mysql.svg", "/php.svg", "/laravel.svg"],
    link: "",
    sourceCode: "https://github.com/fattahmaulana/catatan_keuangan_coffee",
  },
  {
    id: 5,
    title: "Coffeeshop Landing Page",
    des: "A coffeeshop landing page introduces the brand, showcases the menu, promotions, location, and simplifies ordering.",
    img: "/gcc.png",
    iconLists: ["/tailwind.svg", "/php.svg"],
    link: "https://gccoffeeshop.vercel.app/",
    sourceCode: "https://github.com/fattahmaulana/coffeeshop_landingpage",
  },
  {
    id: 6,
    title: "Portofolio Design Graphic",
    des: "A showcase of design works, creativity, and skills to highlight expertise and experience.",
    img: "/graphic.png",
    iconLists: ["/illustrator.svg", "/photoshop.svg"],
    link: "https://www.behance.net/fattahmaulana",
    sourceCode: "https://www.behance.net/fattahmaulana",
  },
] as const;

export const testimonials = [
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
] as const;



export const skillCategories = [
  {
    category: "Languages",
    skills: [
      { name: "HTML5", img: "/html5.svg" },
      { name: "CSS3", img: "/css3.svg" },
      { name: "JavaScript", img: "/javascript.svg" },
      { name: "PHP", img: "/php.svg" },
      { name: "Python", img: "/python.svg" },
      { name: "C/C++", img: "/cplusplus.svg" },
    ],
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      { name: "Next.js", img: "/nextjs.svg" },
      { name: "Tailwind CSS", img: "/tailwind.svg" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MySQL", img: "/mysql.svg" },
      { name: "phpMyAdmin", img: "/phpmyadmin.svg" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", img: "/git.svg" },
      { name: "GitHub", img: "/github.svg" },
      { name: "VS Code", img: "/vscode.svg" },
      { name: "Power BI", img: "/powerbi.svg" },
      { name: "Figma", img: "/figma.svg" },
      { name: "Canva", img: "/canva.svg" },
      { name: "Adobe", img: "/adobe.svg" },
      { name: "Blender", img: "/blender.svg" },
    ],
  },
];






export const socialMedia = [
  {
    id: 1,
    name: "Facebook",
    img: "/facebook.svg",
    link: "https://www.facebook.com/czyllejohanne",
  },
  {
    id: 2,
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/czyllejohannemagpantay",
  },
  {
    id: 3,
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/zeejojo",
  },
  {
    id: 4,
    name: "Email",
    img: "/email.svg",
    link: "mailto:smczyllejohanne@gmail.com",
  },
] as const;
