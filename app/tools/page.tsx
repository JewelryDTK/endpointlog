import { ArrowRight } from 'lucide-react';
import { articleUrl, posts, toolDetails } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('Tools', 'Practical Microsoft workplace scripts and builds with context, safeguards and outcomes.', '/tools/');
export default function Tools() {
  const builds = posts.filter((post) => post.type === 'Build');
  return (
    <main id="main">
      <header className="mast">
        <div className="shell">
          <div>
            <p className="edition">PowerShell &amp; Microsoft Graph</p>
            <h1>Tools</h1>
            <p>Scripts I use to reset my Intune lab and manage Windows Autopilot devices.</p>
          </div>
          <div className="snippet">
            <span>Intune-Nuke.ps1</span>
            <code><b>Connect-MgGraph</b> @connectArgs<br />$ctx = <b>Get-MgContext</b></code>
          </div>
        </div>
      </header>
      <section className="shell tool-list" aria-label="Practical tools">
        {builds.map((post) => {
          const detail = toolDetails[post.id];
          return (
            <article className="tool-card" key={post.id}>
              <img src={post.image} alt="" />
              <div className="tool-main">
                <div className="tool-title-row"><span className="edition">{detail.name}</span><span>{post.date}</span></div>
                <h2><a href={articleUrl(post)}>{post.title}</a></h2>
                <div className="tool-details">
                  <p>{detail.problem}</p>
                  <p>{detail.outcome}</p>
                </div>
                <div className="tech-list">{detail.technology.map((technology) => <span key={technology}>{technology}</span>)}</div>
                <div className="tool-action"><a href={articleUrl(post)}>View build notes <ArrowRight size={16} /></a></div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
