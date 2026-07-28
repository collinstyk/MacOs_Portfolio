import { ArrowLeft, ArrowRight, ExternalLink, Search, Share } from "lucide-react";
import { BLOG_POSTS } from "@constants";
import AppScreen from "./AppScreen";

export default function Safari() {
  return (
    <AppScreen>
      <AppScreen.Root>
        <AppScreen.Header title="Articles" trailingAction={<button type="button" className="header-icon-button" aria-label="Share articles"><Share /></button>} />
        <AppScreen.Content className="safari-content">
          <div className="touch-content-width">
            <div className="safari-address"><Search aria-hidden="true" /><span>My Developer Blog</span></div>
            <div className="article-grid">
              {BLOG_POSTS.map((post) => (
                <article className="article-card" key={post.id}>
                  <img src={post.image} alt="" />
                  <div><time>{post.date}</time><h2>{post.title}</h2><a href={post.link} target="_blank" rel="noopener noreferrer">Read article <ExternalLink size={15} /></a></div>
                </article>
              ))}
            </div>
          </div>
        </AppScreen.Content>
        <AppScreen.Footer className="safari-toolbar" aria-label="Browser toolbar">
          <ArrowLeft aria-hidden="true" /><ArrowRight aria-hidden="true" className="muted" /><Share aria-hidden="true" />
        </AppScreen.Footer>
      </AppScreen.Root>
    </AppScreen>
  );
}
