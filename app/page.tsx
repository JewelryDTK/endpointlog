import { ArrowRight, ArrowUpRight, Rss } from 'lucide-react';
import { ContributionCard } from '@/components/site-parts';
import { posts, topics } from '@/lib/content';
import { websiteSchema } from '@/lib/seo';

export default function Home() {
  const selected = [...posts].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 8);
  return (
    <main id="main" className="shell journal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <section>
        <div className="section-heading">
          <h1>Latest articles</h1>
          <a className="plain-link" href="/knowledge/">All articles <ArrowRight size={15} /></a>
        </div>
        {selected.map((post, index) => <ContributionCard key={post.id} post={post} lead={index === 0} />)}
        <a className="plain-link older" href="/knowledge/">Browse the archive <ArrowRight size={15} /></a>
      </section>
      <aside className="rail">
        <section>
          <a className="profile" href="/about/">
            <img src="/assets/jewelry.jpg" width="48" height="48" alt="" />
            <strong>Jewelry Kenepa</strong>
          </a>
          <p>I write about managing and securing Microsoft environments, and the scripts I build along the way.</p>
          <a className="plain-link" href="https://www.linkedin.com/in/jewelrykenepa/">LinkedIn <ArrowUpRight size={14} /></a>
        </section>
        <nav aria-label="Topics">
          <h2>Topics</h2>
          {topics.map(topic => (
            <a key={topic} href={'/knowledge/?topic=' + encodeURIComponent(topic)}>
              {topic}<span>{posts.filter(post => post.topics.includes(topic)).length}</span>
            </a>
          ))}
        </nav>
        <a className="plain-link" href="/feed.xml"><Rss size={15} /> RSS feed</a>
      </aside>
    </main>
  );
}
