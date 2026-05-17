import { Project, TechItem } from "./types";

export const TECH_STACK: TechItem[] = [
  { name: "Laravel", icon: "fa-brands fa-laravel", color: "text-red-500" },
  { name: "PHP", icon: "fa-brands fa-php", color: "text-indigo-400" },
  { name: "MySQL", icon: "fa-solid fa-database", color: "text-blue-500" },
  { name: "Next.js", icon: "fa-solid fa-n", color: "text-white" },
  { name: "React", icon: "fa-brands fa-react", color: "text-cyan-400" },
  { name: "TypeScript", icon: "fa-solid fa-code", color: "text-blue-600" },
  { name: "Tailwind", icon: "fa-solid fa-wind", color: "text-sky-400" },
  {
    name: "Bootstrap",
    icon: "fa-brands fa-bootstrap",
    color: "text-purple-600",
  },
  { name: "Figma", icon: "fa-brands fa-figma", color: "text-orange-400" },
];

import PureByHasina from "@/public/images/purebyhasina.png";
import HKF from "@/public/images/hkf.png";
import Ovyn from "@/public/images/ovyn.png";
import OlexPay from "@/public/images/olexpay.png";
import olodrop from "@/public/images/olodrop.png";
import olollc from "@/public/images/olollc.png";
import poshakshop from "@/public/images/poshakshop.png";
import ski from "@/public/images/ski.png";
import skinscalp from "@/public/images/skinandscalp.png";
import smartcity from "@/public/images/smart-city.png";
import ventotech from "@/public/images/ventotech.png";
import walletmix from "@/public/images/walletmix.png";
import wovyn from "@/public/images/wovyn.png";

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Event Management System",
    description:
      "A comprehensive Event solution built with Laravel, MySQL, jQuery, Javascript and Bootstrap.",
    category: "Full Stack",
    image: PureByHasina,
    tags: ["Laravel", "MySQL", "jQuery", "Bootstrap"],
    link: "https://www.purebyhasina.com/dev/",
  },
  {
    id: 2,
    title: "Foundation NGO",
    description:
      "A non-profit, humanitarian and social development organization that has been actively contributing to social welfare in Bangladesh since 2010.",
    category: "Frontend",
    image: HKF,
    tags: ["Next.js", "React JS", "TypeScript", "bKash", "Tailwind"],
    link: "https://hkf.ink/",
  },
  {
    id: 3,
    title: "Software Company",
    description: "A software development company based on USA, Taxas.",
    category: "Frontend",
    image: Ovyn,
    tags: ["Next.js", "React JS", "TypeScript", "bKash", "Tailwind"],
    link: "#",
  },
  {
    id: 4,
    title: "Online Payment Gateway",
    description: "An Online payment Gateway Service Provider in Bangladesh",
    category: "CMS",
    image: OlexPay,
    tags: ["Wordpress", "MySQL", "Bootstrap"],
    link: "https://olexpay.com/",
  },
  {
    id: 5,
    title: "Online Shop DropShipping",
    description:
      "An Online Shop that run there business by DropShipping as a vendor of CJ Drop",
    category: "CMS",
    image: olodrop,
    tags: ["Wordpress", "MySQL", "Bootstrap"],
    link: "https://olodrop.com/",
  },
  {
    id: 6,
    title: "Online Shop for Clothing",
    description: "An Online Shop is a single vendor business clothing business",
    category: "Full Stack",
    image: poshakshop,
    tags: ["Laravel", "MySQL", "Javascript", "Bootstrap"],
    link: "https://poshakshop.com/",
  },
  {
    id: 7,
    title: "Company Website",
    description:
      "A Company Website where they have a product Currency Checker Pen",
    category: "Full Stack",
    image: ski,
    tags: ["Wordpress", "MySQL", "Javascript", "Bootstrap"],
    link: "https://ski.com.bd/",
  },
  {
    id: 8,
    title: "Salon Website",
    description: "A Salon Website where they have defferent kind salon service",
    category: "CMS",
    image: skinscalp,
    tags: ["Wordpress", "MySQL", "Javascript", "Bootstrap"],
    link: "https://skinandscalp.us/",
  },
  {
    id: 9,
    title: "Chittagong City Coporation",
    description: "Chittagong City Coporation Website Landing Page",
    category: "Full Stack",
    image: smartcity,
    tags: ["Laravel", "MySQL", "Javascript", "Bootstrap"],
    link: "https://smartcity.cholbe.com/",
  },
  {
    id: 10,
    title: "Software Company",
    description:
      "Vento Technology is Software Company based in Dhaka, Bangladesh",
    category: "CMS",
    image: ventotech,
    tags: ["Wordpress", "MySQL", "Javascript", "Bootstrap"],
    link: "https://ventotech.net/",
  },
  {
    id: 11,
    title: "Company Website",
    description:
      "Walletmix is a Payment Gateway & Software Development Company based in Dhaka, Bangladesh",
    category: "CMS",
    image: walletmix,
    tags: ["Wordpress", "MySQL", "Javascript", "Bootstrap"],
    link: "https://walletmix.com/",
  },
  {
    id: 12,
    title: "Ecommerce",
    description: "Wovyn is a online shop based in Dhaka, Bangladesh",
    category: "CMS",
    image: wovyn,
    tags: ["Wordpress", "MySQL", "Javascript", "Bootstrap"],
    link: "https://wovyn.us/",
  },
];
