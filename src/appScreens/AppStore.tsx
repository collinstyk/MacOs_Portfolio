import { PORTFOLIO_PROJECTS } from "@constants/portfolio";
import AppScreen from "./AppScreen";

export default function AppStore() {
  return (
    <AppScreen>
      <AppScreen.Root>
        <AppScreen.Header title="My Apps" />
        <AppScreen.Content className="app-store-content">
          <div className="touch-content-width">
            <div className="store-intro"><p className="touch-eyebrow">Developer spotlight</p><h2>Applications built by Collins</h2><p>Useful, considered digital products across web and mobile.</p></div>
            <div className="store-grid">
              {PORTFOLIO_PROJECTS.map((project) => (
                <article className="store-card" key={project.id}>
                  <img src={project.image} alt="" />
                  <div><p className="touch-eyebrow">{project.category}</p><h3>{project.name}</h3><p>{project.description}</p>
                    {project.projectLink && <a href={project.projectLink} target="_blank" rel="noopener noreferrer">GET</a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </AppScreen.Content>
      </AppScreen.Root>
    </AppScreen>
  );
}
