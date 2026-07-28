import { useState } from "react";
import { CircleEllipsis, ExternalLink, Folder, FolderClosed } from "lucide-react";
import AboutTabIcon from "@components/icons/AboutTabIcon";
import { PORTFOLIO_ABOUT, PORTFOLIO_PROJECTS } from "@constants/portfolio";
import AppScreen from "./AppScreen";

type FilesTab = "portfolio" | "projects" | "about";

export default function Files() {
  const [tab, setTab] = useState<FilesTab>("portfolio");

  return (
    <AppScreen>
      <AppScreen.Root aria-label="Portfolio application">
        <AppScreen.Header
          title="Collins’ Portfolio"
          trailingAction={
            <button type="button" className="header-icon-button" aria-label="More portfolio options">
              <CircleEllipsis aria-hidden="true" />
            </button>
          }
        />
        <AppScreen.Content className="files-content">
          {tab === "portfolio" && (
            <div className="touch-content-width files-overview">
              <p className="touch-eyebrow">Portfolio</p>
              <h2>Ideas, thoughtfully built.</h2>
              <p>A selection of web and mobile experiences designed and developed by Collins.</p>
              <button type="button" className="ios-primary-button" onClick={() => setTab("projects")}>
                Browse projects
              </button>
              <div className="project-strip">
                {PORTFOLIO_PROJECTS.map((project) => (
                  <img key={project.id} src={project.image} alt="" />
                ))}
              </div>
            </div>
          )}
          {tab === "projects" && (
            <div className="touch-content-width project-grid">
              {PORTFOLIO_PROJECTS.map((project) => (
                <article className="project-card" key={project.id}>
                  <img src={project.image} alt={`Preview of ${project.name}`} />
                  <div>
                    <p className="touch-eyebrow">{project.category}</p>
                    <h2>{project.name}</h2>
                    <p>{project.description}</p>
                    <div className="card-actions">
                      {project.projectLink && <a href={project.projectLink} target="_blank" rel="noopener noreferrer">View project <ExternalLink size={15} /></a>}
                      {project.designLink && <a href={project.designLink} target="_blank" rel="noopener noreferrer">Design</a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
          {tab === "about" && (
            <article className="touch-content-width about-card">
              <img src={PORTFOLIO_ABOUT.image} alt="Collins" />
              <p className="touch-eyebrow">About me</p>
              <h2>{PORTFOLIO_ABOUT.subtitle}</h2>
              {PORTFOLIO_ABOUT.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </article>
          )}
        </AppScreen.Content>
        <AppScreen.Footer className="files-tabs">
          <FilesTabButton active={tab === "portfolio"} label="Portfolio" onClick={() => setTab("portfolio")} icon={<FolderClosed />} />
          <FilesTabButton active={tab === "projects"} label="Projects" onClick={() => setTab("projects")} icon={<Folder />} />
          <FilesTabButton active={tab === "about"} label="About" onClick={() => setTab("about")} icon={<AboutTabIcon />} />
        </AppScreen.Footer>
      </AppScreen.Root>
    </AppScreen>
  );
}

function FilesTabButton({ active, label, onClick, icon }: { active: boolean; label: string; onClick: () => void; icon: React.ReactNode }) {
  return <button type="button" className={active ? "active" : ""} onClick={onClick} aria-pressed={active}>{icon}<span>{label}</span></button>;
}
