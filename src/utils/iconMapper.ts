import {
  FileText
} from "@lucide/astro";

import GitHub from "../components/icons/GitHub.astro";
import LinkedIn from "../components/icons/LinkedIn.astro";
import Email from "../components/icons/Email.astro";
import Tryhackme from "../components/icons/Tryhackme.astro";

export const iconMap = {
  GitHub,
  LinkedIn,
  Email,
  FileText,
  Tryhackme,
};

export type IconName = keyof typeof iconMap;

export function getIcon(iconName: IconName) {
  return iconMap[iconName];
}