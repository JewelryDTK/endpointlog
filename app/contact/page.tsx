import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('Contact', 'Contact Jewelry Kenepa about EndpointLog articles, PowerShell scripts and Microsoft Intune.', '/contact/');

export default function Contact() {
  return (
    <main id="main">
      <header className="mast">
        <div className="shell contact-intro">
          <div>
            <p className="edition">Get in touch</p>
            <h1>Contact</h1>
            <p>Found a mistake in an article, tried one of my scripts or got a different result in your tenant? Send me a message on LinkedIn.</p>
            <a className="mast-link" href="https://www.linkedin.com/in/jewelrykenepa/" target="_blank" rel="noopener noreferrer">Message me on LinkedIn <ArrowUpRight size={17} /></a>
          </div>
          <a className="profile" href="/about/">
            <img src="/assets/jewelry.jpg" width="70" height="70" alt="" />
            <span><strong>Jewelry Kenepa</strong><small>Senior Workplace Engineer</small></span>
          </a>
        </div>
      </header>
      <div className="shell journal">
        <section>
          <div className="section-heading"><h2>What to include</h2></div>
          <div className="story">
            <h3>Feedback on an article</h3>
            <p>Send the link and point me to the step or setting that looks different. If Microsoft has moved it, a screenshot of the new location helps.</p>
            <h3>A script that didn’t behave as expected</h3>
            <p>Include the script name, your PowerShell version and the exact error message. Please remove tenant details, usernames and secrets before sharing.</p>
          </div>
        </section>
        <aside className="rail">
          <nav aria-label="EndpointLog links">
            <h2>Explore EndpointLog</h2>
            <a href="/knowledge/">Article archive <ArrowRight size={15} /></a>
            <a href="/tools/">Scripts and tools <ArrowRight size={15} /></a>
          </nav>
        </aside>
      </div>
    </main>
  );
}
