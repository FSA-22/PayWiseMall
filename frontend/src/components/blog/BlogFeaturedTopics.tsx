import { featuredBlogPosts } from '@/data/blog';
import { BlogArticleCard } from './BlogArticleCard';

export function BlogFeaturedTopics() {
  return (
    <section
      aria-labelledby="featured-topics-heading"
      className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <h2
        id="featured-topics-heading"
        className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl"
      >
        Featured Topics
      </h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {featuredBlogPosts.map((post) => (
          <BlogArticleCard key={post.id} post={post} variant="featured" />
        ))}
      </div>
    </section>
  );
}
