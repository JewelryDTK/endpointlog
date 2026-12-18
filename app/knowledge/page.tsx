import { ArticleLibrary } from '@/components/article-library';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('Knowledge', 'Browse practical Microsoft workplace guides, builds and insights.', '/knowledge/');
export default function Knowledge() {
  return (
    <main id="main">
      <ArticleLibrary />
    </main>
  );
}
