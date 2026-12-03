/* Site content lives in content.json — edit that one file (even from the
   GitHub web editor) and the site rebuilds itself on push. This module
   only re-exports it with types for the components. */
import content from "./content.json";

export const PERSONAL_INFO = content.PERSONAL_INFO;
export const STATS = content.STATS;
export const SKILL_LEVELS = content.SKILL_LEVELS;
export const SKILLS = content.SKILLS;
export const EXPERIENCE = content.EXPERIENCE;
export const EDUCATION = content.EDUCATION;
export const CERTIFICATIONS = content.CERTIFICATIONS;
export const PROJECTS = content.PROJECTS;
