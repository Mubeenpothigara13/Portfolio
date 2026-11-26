import { FiGithub, FiLinkedin, FiInstagram, FiMail } from "react-icons/fi";

// Personal details shown across the site. Edit here, not in components.
export const PROFILE = {
  name: "Mubeen Pothigara",
  firstName: "Mubeen",
  role: "Full Stack Developer",
  roles: ["Full Stack Developer", "React & React Native Dev", "Backend Builder", "Data-Curious Engineer"],
  location: "Himmatnagar, Gujarat, India",
  shortLocation: "Gujarat, India",
  email: "mubeenpothigara2002@gmail.com",
  experience: "1+ Year",
  company: "E-Procurement Technologies",
  // Set to a path like "/resume.pdf" (file in /public) to show the Resume buttons.
  resume: null,
  available: true,
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Mubeenpothigara13", Icon: FiGithub },
  // TODO: replace with your real profile URLs
  { label: "LinkedIn", href: "https://www.linkedin.com/", Icon: FiLinkedin },
  { label: "Instagram", href: "https://www.instagram.com/", Icon: FiInstagram },
  { label: "Email", href: `mailto:${PROFILE.email}`, Icon: FiMail },
];

export const NAV = [
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/experience", label: "Experience" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];
