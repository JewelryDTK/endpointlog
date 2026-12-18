import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ContributionCard } from '@/components/site-parts';
import { posts } from '@/lib/content';
import { authorSchema, pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('About Jewelry Kenepa', 'About Jewelry Kenepa and the practical Microsoft workplace knowledge documented on EndpointLog.', '/about/');
const focusAreas = [
  { name: 'Microsoft Intune', topic: 'Endpoints' },
  { name: 'Identity & security', topic: 'Security' },
  { name: 'PowerShell & Graph', topic: 'Automation' },
  { name: 'Microsoft 365 Copilot', topic: 'AI & Copilot' },
] as const;
export default function About() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchema) }} />
      <header className="mast">
        <div className="shell biography">
          <img src="/assets/jewelry.jpg" alt="Jewelry Kenepa" width="176" height="176" />
          <div>
            <p className="edition">About the author</p>
            <h1>Jewelry Kenepa</h1>
            <p>I’m a Senior Workplace Engineer based in the Netherlands. I write about the Microsoft environments I manage and the tools I build along the way.</p>
            <a className="mast-link" href="https://www.linkedin.com/in/jewelrykenepa/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </header>
      <div className="shell journal">
        <section>
          <div className="section-heading"><h2>Why I write EndpointLog</h2></div>
          <div className="story">
            <p>When I built my first Intune lab reset script, it asked me to type YES before deleting anything. There was one problem: it didn’t tell me which tenant I was about to empty.</p>
            <p>In the <a href="/article/i-rebuilt-my-intune-nuke-button/">second version</a>, I made the script show the tenant and ask me to type its domain. That’s the kind of detail I want to read about before I run someone else’s code.</p>
            <p>That’s why I write here. I share what I tried, where it went wrong and what I’d do differently next time.</p>
          </div>
          <div className="section-heading"><h2>Latest articles</h2><a href="/knowledge/" className="plain-link">All articles <ArrowRight size={16} /></a></div>
          {posts.slice(0, 3).map((post) => <ContributionCard key={post.id} post={post} />)}
        </section>
        <aside className="rail">
          <nav aria-label="Areas of focus">
            <h2>What I write about</h2>
            {focusAreas.map(({ name, topic }) => <a key={name} href={`/knowledge/?topic=${encodeURIComponent(topic)}`}>{name}<ArrowRight size={15} /></a>)}
          </nav>
          <a className="plain-link" href="/contact/">Get in touch <ArrowRight size={15} /></a>
        </aside>
      </div>
    </main>
  );
}
