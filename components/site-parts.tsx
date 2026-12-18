import { articleUrl, type Post } from '@/lib/content';
import { CookieSettingsButton } from './cookie-consent';

export function ContributionCard({ post, lead = false }: { post: Post; lead?: boolean }) {
  return (
    <article className={lead ? 'entry lead' : 'entry'}>
      <div>
        <div className="entry-meta">
          <time dateTime={new Date(post.date + ' 00:00:00 GMT').toISOString().slice(0, 10)}>{post.date}</time>
          <span>{post.topics[0]}</span>
          <span>{post.minutes} min read</span>
        </div>
        <h2><a href={articleUrl(post)}>{post.title}</a></h2>
        <p>{post.summary}</p>
      </div>
      <img className="entry-art" src={post.image} alt="" width="180" height="100" loading={lead ? "eager" : "lazy"} />
    </article>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer shell">
      <span>© 2026 Jewelry Kenepa</span>
      <nav aria-label="Connect">
        <a href="https://www.linkedin.com/in/jewelrykenepa/">LinkedIn</a>
        <a href="/feed.xml">RSS</a>
      </nav>
      <nav aria-label="Legal">
        <a href="/privacy/">Privacy</a><a href="/cookies/">Cookies</a>
        <a href="/disclaimer/">Disclaimer</a><CookieSettingsButton />
      </nav>
    </footer>
  );
}
