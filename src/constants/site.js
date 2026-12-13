/*
 * Profile, navigation and contact details used by the always-loaded shell
 * (navbar and footer). Kept free of images and icons so the first-load bundle
 * stays small; project, credential and skill content lives in ./index.js.
 */

export const navItems = [
  { id: "home", label: "Home", path: "/" },
  { id: "about", label: "Profile", path: "/#about" },
  { id: "experience", label: "Experience Log", path: "/#experience" },
  { id: "education", label: "Education Log", path: "/#education" },
  { id: "projects", label: "Engineered Work", path: "/#projects" },
  { id: "certifications", label: "Certifications", path: "/#certifications" },
];

export const legalLinks = [
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Terms & Conditions", path: "/terms-and-conditions" },
];

export const heroContent = {
  eyebrow: "Senior Mobile Developer @ IRISS Inc.",
  availability: "Engineering Enterprise Mobile, IoT, AI & Hybrid Cloud Solutions",
  location: "Bengaluru, India",
  toolbox: ["Flutter", "Dart", "Clean Architecture", "SOLID", "GitHub Actions"],
  linkedin: {
    href: "https://www.linkedin.com/in/priyanshubej/",
    handle: "@priyanshubej",
    label: "Connect on LinkedIn",
  },
  stats: [
    { value: "4.5+ yrs", label: "Production experience" },
    { value: "15+ apps", label: "Shipped across stores" },
    { value: "Crores", label: "Revenue impact" },
  ],
  secondaryAction: { label: "Start a conversation", href: "/contact" },
};

export const socialLinks = [
  {
    label: "Email",
    href: "mailto:codewithpriyanshubej@gmail.com",
    handle: "codewithpriyanshubej@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/priyanshubej/",
    handle: "@priyanshubej",
  },
  {
    label: "GitHub",
    href: "https://github.com/Priyanshu-Bej",
    handle: "@Priyanshu-Bej",
  },
];

export const contactChannels = [
  {
    type: "email",
    label: "Email",
    value: "codewithpriyanshubej@gmail.com",
    href: "mailto:codewithpriyanshubej@gmail.com",
  },
  {
    type: "location",
    label: "Currently in",
    value: "Bengaluru, India",
  },
  {
    type: "freelance",
    label: "Freelance",
    value: "Open for collaborations",
  },
];
