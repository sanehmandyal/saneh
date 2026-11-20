import {
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript, SiHtml5, SiTailwindcss,
  SiGit, SiGithub, SiPostman, SiVercel, SiRender, SiVite, SiBootstrap, SiJsonwebtokens,
  SiGmail,
} from "react-icons/si";
import { FaCss3Alt, FaLinkedinIn, FaInstagram, FaXTwitter, FaGithub, FaWhatsapp } from "react-icons/fa6";
import {
  LuGlobe, LuPlane, LuSparkles, LuLayers, LuLayoutDashboard, LuRefreshCw, LuSmartphone, LuCode,
  LuGauge, LuMessagesSquare, LuTarget, LuBrush, LuCloud, LuPlug, LuTerminal, LuMonitorSmartphone,
  LuShieldCheck,
} from "react-icons/lu";

// Keys you can use in portfolioData.js for skills / hero badges
export const skillIcons = {
  react: SiReact,
  nodejs: SiNodedotjs,
  mongodb: SiMongodb,
  express: SiExpress,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3: FaCss3Alt,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  jwt: SiJsonwebtokens,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
  vercel: SiVercel,
  render: SiRender,
  vite: SiVite,
  vscode: LuTerminal,
  api: LuPlug,
  auth: LuShieldCheck,
  responsive: LuMonitorSmartphone,
  cloud: LuCloud,
  code: LuCode,
};

// Keys you can use for services / about highlights / why-me cards
export const serviceIcons = {
  globe: LuGlobe,
  plane: LuPlane,
  sparkles: LuSparkles,
  layers: LuLayers,
  dashboard: LuLayoutDashboard,
  refresh: LuRefreshCw,
  mobile: LuSmartphone,
  code: LuCode,
  gauge: LuGauge,
  messages: LuMessagesSquare,
  target: LuTarget,
  brush: LuBrush,
};

export const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  whatsapp: FaWhatsapp,
  gmail: SiGmail,
  instagram: FaInstagram,
  twitter: FaXTwitter,
};

export const SkillIcon = ({ name, ...props }) => {
  const I = skillIcons[name] || LuCode;
  return <I aria-hidden="true" {...props} />;
};
export const ServiceIcon = ({ name, ...props }) => {
  const I = serviceIcons[name] || LuSparkles;
  return <I aria-hidden="true" {...props} />;
};
