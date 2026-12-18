import { ArrowRight } from 'lucide-react';
import { articleUrl, posts, toolDetails } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('Tools', 'Practical Microsoft workplace scripts and builds with context, safeguards and outcomes.', '/tools/');
export default function Tools() {
  const builds = posts.filter((post) => post.type === 'Build');
  return (
    <main id="main">
      <header className="page-heading shell">
        <div><h1>Tools</h1></div>
        <p>Scripts and practical solutions, including the problem, technology and decisions behind them.</p>
      </header>
      <section className="shell tool-list" aria-label="Practical tools">
        {builds.map((post) => {
          const detail = toolDetails[post.id];
          return (
            <article className="tool-card" key={post.id}>
              <div className="tool-main">
                <div className="tool-title-row"><span className="type-badge type-build">Build</span><span>{post.date}</span></div>
                <h2><a href={articleUrl(post)}>{post.title}</a></h2>
                <div className="tool-details">
                  <div><span className="micro-label">Problem</span><p>{detail.problem}</p></div>
                  <div><span className="micro-label">Outcome</span><p>{detail.outcome}</p></div>
                </div>
                <div className="tech-list">{detail.technology.map((technology) => <span key={technology}>{technology}</span>)}</div>
              </div>
              <div className="tool-action"><a href={articleUrl(post)}>Open build notes <ArrowRight size={16} /></a></div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
