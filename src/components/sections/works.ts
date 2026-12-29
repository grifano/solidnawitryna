import cOctopusCover from "@/assets/c-octopus-cover.jpeg";
import fresnoCover from "@/assets/fresno-samurai-arts-cover.jpeg";
import simpleprintCover from "@/assets/simpleprint-cover.jpeg";
import { getPublishedWorks } from "@/app/work-content";
import { CASES_HREF } from "./links";

/*
 * Проєкти для карток у Realizacje і мініатюр у Usługi. Картка веде на кейс, щойно його опубліковано
 * в адмінці з адресою зі slug. До того — на секцію Realizacje. SimplePrint сторінки не матиме.
 */
const projects = {
  fresno: { title: "Fresno Samurai Arts", image: fresnoCover, slug: "fresno-samurai-arts" },
  cOctopus: { title: "C-Octopus", image: cOctopusCover, slug: "c-octopus" },
  simplePrint: { title: "SimplePrint", image: simpleprintCover, slug: null },
};

export async function getProjects() {
  const published = new Set((await getPublishedWorks()).map((work) => work.slug));
  const link = ({ slug, ...project }: (typeof projects)[keyof typeof projects]) => ({
    ...project,
    href: slug && published.has(slug) ? `/work/${slug}` : CASES_HREF,
  });
  return {
    fresno: link(projects.fresno),
    cOctopus: link(projects.cOctopus),
    simplePrint: link(projects.simplePrint),
  };
}
