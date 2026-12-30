import { BlogFeaturedTopics } from './BlogFeaturedTopics';
import { BlogHero } from './BlogHero';
import { BlogNewsletter } from './BlogNewsletter';
import { BlogPostListing } from './BlogPostListing';

export function BlogPage() {
  return (
    <main className="w-full space-y-10 pt-20 sm:space-y-12">
      <BlogHero />
      <BlogFeaturedTopics />
      <BlogPostListing />
      <BlogNewsletter />
    </main>
  );
}
