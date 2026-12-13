import { FiBriefcase, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

import { profileImages, projectLogos } from "../assets";

/*
 * Link-in-bio page (/links) — the single file to edit.
 *
 * - Promote a different app: replace `featured` (or set it to null to hide it)
 *   and update `campaign` so Play Console attributes installs to the new reels.
 * - Hide a link without deleting it: `enabled: false`.
 * - Reorder: move entries within their array.
 * - A connect entry with `copy` instead of `href` copies that text on tap.
 */
export const linkPage = {
  // Appended to Play Store links as install-referrer UTM tags.
  campaign: "namma_karnataka_reels",
  source: "instagram",
  medium: "linkinbio",

  profile: {
    name: "Priyanshu Bej",
    role: "Senior Mobile Developer",
    bio: "Building mobile apps and AI-powered experiences. Currently shipping Namma Karnataka.",
    location: "Bengaluru, India",
    photo: profileImages.priyanshu,
    photoAlt: "Priyanshu Bej",
  },

  featured: {
    enabled: true,
    badge: "New app",
    title: "Namma Karnataka",
    subtitle: "Explore & Talk",
    tagline:
      "Explore Karnataka's places, food and culture, and talk with people in Kannada, all in one app.",
    icon: projectLogos["namma-karnataka"],
    highlights: ["Places & food streets", "Local creators", "Kannada phrases"],
    facts: ["Travel & Local", "Free", "Android"],
    cta: "Get it on Google Play",
    href: "https://play.google.com/store/apps/details?id=com.priyanshubej.nammakarnataka",
  },

  // Highlighted card linking to the full portfolio; null hides it.
  portfolio: {
    label: "Explore my full portfolio",
    subtitle: "Projects, experience & more",
    href: "/",
  },

  connect: [
    {
      id: "linkedin",
      label: "LinkedIn",
      subtitle: "@priyanshubej",
      href: "https://www.linkedin.com/in/priyanshubej/",
      icon: FiLinkedin,
      enabled: true,
    },
    {
      id: "github",
      label: "GitHub",
      subtitle: "@Priyanshu-Bej",
      href: "https://github.com/Priyanshu-Bej",
      icon: FiGithub,
      enabled: true,
    },
    {
      id: "email",
      label: "Email",
      subtitle: "codewithpriyanshubej@gmail.com",
      // `copy` makes the row copy this text instead of opening a link.
      copy: "codewithpriyanshubej@gmail.com",
      icon: FiMail,
      enabled: true,
    },
    {
      id: "hire",
      label: "Work with me",
      subtitle: "Freelance & collaborations",
      href: "/contact",
      icon: FiBriefcase,
      enabled: true,
    },
  ],
};
