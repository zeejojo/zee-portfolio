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
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "",
  },

  {
    id: 4,
    title: "Technical Skills",
    description: "",
    className: "lg:col-span-3 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "",
  },


] as const;


export const projects = [
  {
    id: 1,
    title: "Santorini Showcase",
    des: "A responsive travel website inspired by Santorini, Greece, featuring destination highlights, an image gallery, and interactive elements.",
    img: "/santorini.png",
    iconLists: ["/html5.svg", "/css3.svg", "/javascript.svg"],
    link: "https://zeejojo.github.io/showcase_santorini",
  },
  {
    id: 2,
    title: "Characters API",
    des: "A web application that fetches and displays character information from a public API, using JavaScript to handle requests and dynamically present data.",
    img: "/char.png",
    iconLists: ["/html5.svg", "/css3.svg", "/javascript.svg"],
    link: "https://zeejojo.github.io/characters_api",
  },
  {
    id: 3,
    title: "Film Gallery",
    des: "A responsive film gallery website designed to showcase and organize movie collections through a clean interface and interactive elements.",
    img: "/film.png",
    iconLists: ["/html5.svg", "/css3.svg", "/javascript.svg"],
    link: "https://zeejojo.github.io/film_gallery",
  },
  {
    id: 4,
    title: "Mouse Showcase",
    des: "A responsive product showcase website featuring computer mice, organized product sections, and an interactive, minimalist interface.",
    img: "/mouse.png",
    iconLists: ["/html5.svg", "/css3.svg", "/javascript.svg"],
    link: "https://zeejojo.github.io/mouse-showcase/",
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
