import { neon } from "@neondatabase/serverless";
import { projects as fallbackProjects } from "../data/projects";
import { signInLab } from "../data/securityLab.mjs";
import { kodeArcade } from "../data/kodeArcade.mjs";
import { vettedSprint } from "../data/vettedSprint.mjs";

let sql;

const aiAccountantOutcomes = fallbackProjects.find(project => project.slug === "ai-accountant").conclusion;

const normalizeAssetPath = (value) => {
  if (typeof value !== "string" || !value.trim()) {
    return value ?? null;
  }

  if (
    value.startsWith("/") ||
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("data:")
  ) {
    return value;
  }

  return `/${value.replace(/^\.?\//, "")}`;
};

const normalizeProjectShape = (project) => ({
  id: project.id ?? null,
  createdAt:
    project.createdAt instanceof Date
      ? project.createdAt.toISOString()
      : project.createdAt ?? project.created_at ?? null,
  title: project.title,
  slug: project.slug,
  subtitle: project.subtitle ?? null,
  year: project.year ?? null,
  technologies: project.technologies ?? null,
  categories: project.categories ?? null,
  filters: Array.isArray(project.filters) ? project.filters : [],
  image: normalizeAssetPath(project.image ?? null),
  description: Array.isArray(project.description) ? project.description : [],
  conclusion: project.slug === "ai-accountant" ? aiAccountantOutcomes
    : Array.isArray(project.conclusion) ? project.conclusion : [],
  nextProjectSlug:
    project.nextProjectSlug ?? project.next_project_slug ?? project.nextProject?.slug ?? null,
  projectImg: Array.isArray(project.projectImg)
    ? project.projectImg.map(normalizeAssetPath).filter(Boolean)
    : project.image
      ? [normalizeAssetPath(project.image)]
      : [],
  excerpt: project.excerpt ?? null,
  status: project.status ?? null,
  caseStudy: project.caseStudy ?? null,
});

const attachNextProject = (projects) => {
  const projectsBySlug = new Map(projects.map((project) => [project.slug, project]));

  return projects.map((project) => ({
    ...project,
    nextProject: project.nextProjectSlug
      ? (() => {
          const nextProject = projectsBySlug.get(project.nextProjectSlug);

          return nextProject
            ? { slug: nextProject.slug, title: nextProject.title }
            : null;
        })()
      : null,
  }));
};

const builtInProjects = [vettedSprint, signInLab, kodeArcade];
const builtInSlugs = new Set(builtInProjects.map(project => project.slug));
const normalizeProjects = (projects) => attachNextProject([
  ...builtInProjects,
  ...projects.filter(project => !builtInSlugs.has(project.slug)),
].map(normalizeProjectShape));

const getSql = () => {
  if (!process.env.DATABASE_URL) {
    return null;
  }

  if (!sql) {
    sql = neon(process.env.DATABASE_URL);
  }

  return sql;
};

const getFallbackProjects = () => normalizeProjects(fallbackProjects);

export const getProjects = async () => {
  const sql = getSql();

  if (!sql) {
    return getFallbackProjects();
  }

  try {
    const rows = await sql`
      SELECT
        id,
        created_at AS "createdAt",
        title,
        slug,
        subtitle,
        year,
        technologies,
        categories,
        filters,
        image,
        description,
        conclusion,
        "nextProjectSlug",
        COALESCE("projectImg", ARRAY[image]) AS "projectImg"
      FROM public.projects
      ORDER BY created_at ASC, title ASC
    `;

    return normalizeProjects(rows);
  } catch (error) {
    if (error?.code === "42P01") {
      return getFallbackProjects();
    }

    throw error;
  }
};

export const getProjectBySlug = async (slug) => {
  const projects = await getProjects();

  return projects.find((project) => project.slug === slug) ?? null;
};

export const getProjectSlugs = async () => {
  const projects = await getProjects();

  return projects.map((project) => project.slug);
};

export const isUsingNeon = () => Boolean(process.env.DATABASE_URL);
