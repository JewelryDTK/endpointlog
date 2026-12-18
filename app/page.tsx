import { ArrowRight, ArrowUpRight, Rss } from 'lucide-react';
import { ContributionCard } from '@/components/site-parts';
import { articleUrl, posts, topics } from '@/lib/content';
import { websiteSchema } from '@/lib/seo';

export default function Home() {
  const [latest, ...selected] = [...posts].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 8);
  return (
    <main id="main" className="front">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <article className="spotlight">
        <a className="shell" href={articleUrl(latest)}>
          <div>
            <div className="edition">Latest in {latest.topics[0]}</div>
            <h1>{latest.title}</h1>
            <p>{latest.summary}</p>
            <div className="read-story">Read article <ArrowRight size={17} /><span>{latest.minutes} min read</span></div>
          </div>
          <img className="entry-art" src={latest.image} alt="" fetchPriority="high" />
        </a>
      </article>
      <div className="shell journal">
      <section>
        <div className="section-heading">
          <h2>Recent articles</h2>
          <a className="plain-link" href="/knowledge/">All articles <ArrowRight size={15} /></a>
        </div>
        {selected.map((post) => <ContributionCard key={post.id} post={post} />)}
        <a className="plain-link older" href="/knowledge/">Browse the archive <ArrowRight size={15} /></a>
      </section>
      <aside className="rail">
        <section>
          <a className="profile" href="/about/">
            <img src="/assets/jewelry.jpg" width="48" height="48" alt="" />
            <strong>Jewelry Kenepa</strong>
          </a>
          <p>I’m a workplace engineer. This is where I share what I test in my Intune lab, what breaks and the PowerShell scripts I use to fix it.</p>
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
      </div>
    </main>
  );
}
