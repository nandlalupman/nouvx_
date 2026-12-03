import { socialProfile } from "./integrations.ts";

// nuovx.com redirects to this HTTPS host. Keep every discovery surface consistent.
export const siteUrl = new URL("https://www.nuovx.com");
export const companyDescription = "NUOVX builds intelligent systems using robotics, AI automation, and machine learning.";
export const coreServices = "Our work includes robotic perception, computer vision, predictive models, and AI tools that automate routine tasks.";

// Public company details from the owner's original settings.doc export.
export const siteTagline = "Engineering the Future with AI & Computer Vision";
export const contactEmail = "info@nuovx.com";
// Phone number supplied directly by the owner after the original settings export.
export const contactPhone = "+919509698089";
export const contactPhoneDisplay = "+91 95096 98089";
export const contactPhoneHref = `tel:${contactPhone}`;
export const companyLocation = "Jaipur, Rajasthan, India";
export const homeTitle = "NUOVX | Intelligent Systems, Robotics & AI Automation";
export const homeDescription = companyDescription;
export const siteKeywords = ["AI development", "computer vision", "machine learning", "deep tech", "NUOVX"];

// Only publish owner-configured profiles. Never guess company handles.
export const socialLinks = [
  { label: "Facebook", href: socialProfile(process.env.NEXT_PUBLIC_FACEBOOK_URL, ["facebook.com", "www.facebook.com"]) },
  { label: "X", href: socialProfile(process.env.NEXT_PUBLIC_TWITTER_URL, ["x.com", "www.x.com", "twitter.com", "www.twitter.com"]) },
  { label: "LinkedIn", href: socialProfile(process.env.NEXT_PUBLIC_LINKEDIN_URL, ["linkedin.com", "www.linkedin.com"]) },
  { label: "Instagram", href: socialProfile(process.env.NEXT_PUBLIC_INSTAGRAM_URL, ["instagram.com", "www.instagram.com"]) },
  { label: "YouTube", href: socialProfile(process.env.NEXT_PUBLIC_YOUTUBE_URL, ["youtube.com", "www.youtube.com"]) },
].filter((link): link is { label: string; href: string } => link.href !== null);
