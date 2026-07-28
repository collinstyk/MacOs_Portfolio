import { locations } from "./index";

export interface PortfolioProject {
  id: number;
  name: string;
  image: string;
  description: string;
  projectLink?: string;
  designLink?: string;
  category: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] =
  locations.work.children.map((project) => {
    const descriptionFile = project.children.find((item) => item.fileType === "txt");
    const imageFile = project.children.find((item) => item.fileType === "img");
    const projectFile = project.children.find((item) => item.fileType === "url");
    const designFile = project.children.find((item) => item.fileType === "fig");

    return {
      id: project.id,
      name: project.name,
      image: imageFile?.imageUrl ?? "/images/folder.png",
      description: descriptionFile?.description?.[0] ?? "A project by Collins.",
      projectLink: projectFile?.href,
      designLink: designFile?.href,
      category: project.name.toLowerCase().includes("app") ? "Application" : "Web project",
    };
  });

const aboutFile = locations.about.children.find((item) => item.fileType === "txt");

export const PORTFOLIO_ABOUT = {
  image: aboutFile?.image ?? "/images/adrian.jpg",
  subtitle: aboutFile?.subtitle ?? "Meet the Developer Behind the Code",
  description: aboutFile?.description ?? [],
};
