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

import FlyankaBD from "@/public/images/flyankabd.png";
import PureByHasina from "@/public/images/purebyhasina.png";
import NejjoMullo from "@/public/images/nejjomullo.png";
import MiraBellaSalon from "@/public/images/mirabellasalon.png";
import PoseSalon from "@/public/images/posesalon.png";
import HKF from "@/public/images/hkf.png";
import VC from "@/public/images/ventocash.png";
import EE from "@/public/images/euroelevation.png";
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
import { ol } from "framer-motion/client";

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Travel Agency Company",
    description:
      "Fly Anka Aviation is your trusted travel agency for air tickets, visa services, holiday packages, Umrah tours, and aviation training.",
    category: "Full Stack",
    image: FlyankaBD,
    tags: ["React JS", "Tailwind", "Framer Motion", "Supabase"],
    link: "https://flyankabd.com",
  },
  {
    id: 2,
    title: "Event Management System",
    description:
      "A comprehensive Event solution built with Laravel, MySQL, jQuery, Javascript and Bootstrap.",
    category: "Full Stack",
    image: PureByHasina,
    tags: ["Laravel", "MySQL", "jQuery", "Bootstrap"],
    link: "https://www.purebyhasina.com/",
  },
  {
    id: 3,
    title: "Agritech Platform",
    description:
      "Nejjo Mullo is a modern agritech platform that directly connects farmers and investors. We work to ensure transparency and prosperity in the agricultural sector.",
    category: "Frontend",
    image: NejjoMullo,
    tags: ["React JS", "TypeScript", "Framer Motion", "Tailwind"],
    link: "https://nejjomullo.com/",
  },
  {
    id: 4,
    title: "Beauty Salon Website",
    description:
      "Mira Bella Salon is a modern beauty salon website that offers a wide range of services for hair, skin, and body care.",
    category: "Frontend",
    image: MiraBellaSalon,
    tags: ["React JS", "TypeScript", "Framer Motion", "Tailwind"],
    link: "https://mirabellasalon.netlify.app/",
  },
  {
    id: 5,
    title: "Foundation NGO",
    description:
      "A non-profit, humanitarian and social development organization that has been actively contributing to social welfare in Bangladesh since 2010.",
    category: "Frontend",
    image: HKF,
    tags: ["Next.js", "React JS", "TypeScript", "bKash", "Tailwind"],
    link: "https://hkf.ink/",
  },
  {
    id: 6,
    title: "Beauty Salon Website",
    description:
      "PoseSalon is a Luxury Hair & Beauty Experience at Pose Salon",
    category: "Frontend",
    image: PoseSalon,
    tags: ["React JS", "TypeScript", "Framer Motion", "Tailwind"],
    link: "https://posesalon.netlify.app/",
  },
  {
    id: 7,
    title: "Vento Cash",
    description:
      "Empowering the next generation of fintech and smart city solutions with premium software engineering.",
    category: "Frontend",
    image: VC,
    tags: ["React JS", "TypeScript", "Tailwind"],
    link: "https://vento.cash/",
  },
  {
    id: 8,
    title: "Elevator and Lift Solution",
    description:
      "Euro Elevation has been serving the elevator and lift industry with honesty and dedication for over a decade. Our core priority is customer safety, quality engineering, and complete customer satisfaction.",
    category: "Frontend",
    image: EE,
    tags: ["React JS", "TypeScript", "Tailwind"],
    link: "https://euroelevation.com/",
  },
  {
    id: 9,
    title: "Software Company",
    description: "A software development company based on USA, Taxas.",
    category: "Frontend",
    image: Ovyn,
    tags: ["Next.js", "React JS", "TypeScript", "bKash", "Tailwind"],
    link: "#",
  },
  {
    id: 10,
    title: "Online Payment Gateway",
    description: "An Online payment Gateway Service Provider in Bangladesh",
    category: "CMS",
    image: OlexPay,
    tags: ["Wordpress", "MySQL", "Bootstrap"],
    link: "https://olexpay.com/",
  },
  {
    id: 11,
    title: "Online Shop DropShipping",
    description:
      "An Online Shop that run there business by DropShipping as a vendor of CJ Drop",
    category: "CMS",
    image: olodrop,
    tags: ["Wordpress", "MySQL", "Bootstrap"],
    link: "https://olodrop.com/",
  },
  {
    id: 12,
    title: "Online Shop for Clothing",
    description: "An Online Shop is a single vendor business clothing business",
    category: "Full Stack",
    image: poshakshop,
    tags: ["Laravel", "MySQL", "Javascript", "Bootstrap"],
    link: "https://poshakshop.com/",
  },
  {
    id: 13,
    title: "Company Website",
    description:
      "A Company Website where they have a product Currency Checker Pen",
    category: "Full Stack",
    image: ski,
    tags: ["Wordpress", "MySQL", "Javascript", "Bootstrap"],
    link: "https://ski.com.bd/",
  },
  {
    id: 14,
    title: "Salon Website",
    description: "A Salon Website where they have defferent kind salon service",
    category: "CMS",
    image: skinscalp,
    tags: ["Wordpress", "MySQL", "Javascript", "Bootstrap"],
    link: "https://skinandscalp.us/",
  },
  {
    id: 15,
    title: "Chittagong City Coporation",
    description: "Chittagong City Coporation Website Landing Page",
    category: "Full Stack",
    image: smartcity,
    tags: ["Laravel", "MySQL", "Javascript", "Bootstrap"],
    link: "https://amaderchattogram.ccc.gov.bd/",
  },
  {
    id: 16,
    title: "Software Company",
    description:
      "Vento Technology is Software Company based in Dhaka, Bangladesh",
    category: "CMS",
    image: ventotech,
    tags: ["Wordpress", "MySQL", "Javascript", "Bootstrap"],
    link: "https://ventotech.net/",
  },
  {
    id: 17,
    title: "Company Website",
    description:
      "Walletmix is a Payment Gateway & Software Development Company based in Dhaka, Bangladesh",
    category: "CMS",
    image: walletmix,
    tags: ["Wordpress", "MySQL", "Javascript", "Bootstrap"],
    link: "https://walletmix.com/",
  },
  {
    id: 18,
    title: "Ecommerce",
    description: "Wovyn is a online shop based in Dhaka, Bangladesh",
    category: "CMS",
    image: wovyn,
    tags: ["Wordpress", "MySQL", "Javascript", "Bootstrap"],
    link: "https://wovyn.us/",
  },
  {
    id: 19,
    title: "Ecommerce",
    description: "OLO LLC is trusted online shopping in Bangladesh. We bring you big deals on Electronics, Computer Accessories, Gaming Chairs, Sound Bars, and Home Appliances like Fridges, Stoves, Ceiling Fans, Stand Fans & Air Purifiers, plus TVs, Travel Luggage, Motorbikes, Health Devices & More — all in one place.",
    category: "CMS",
    image: olollc,
    tags: ["Wordpress", "MySQL", "Javascript", "Bootstrap"],
    link: "https://olollc.com/",
  },
];
