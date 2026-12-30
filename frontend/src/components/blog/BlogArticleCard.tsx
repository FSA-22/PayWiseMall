import { BlogImagePlaceholder } from './BlogImagePlaceholder';
import type { BlogPost } from '@/data/blog';
import { Card, CardContent, CardMedia } from '@/components/ui/card';

type BlogArticleCardProps = {
  post: BlogPost;
  variant: 'featured' | 'list';
};

export function BlogArticleCard({ post, variant }: BlogArticleCardProps) {
  const isFeatured = variant === 'featured';

  return (
    <article className="h-full min-w-0">
      <Card
        className={`h-full bg-muted shadow-none ${
          isFeatured ? '' : 'md:grid md:grid-cols-3'
        }`}
      >
        <CardMedia
          aspectRatio="auto"
          className={
            isFeatured
              ? 'aspect-[1.8]'
              : 'aspect-[1.6] md:col-span-1 md:aspect-auto md:min-h-48'
          }
        >
          <BlogImagePlaceholder
            description={post.imageDescription}
            className="h-full w-full min-h-0 rounded-none border-0 bg-muted p-4"
          />
        </CardMedia>

        <CardContent
          className={`flex min-w-0 flex-col p-4 ${
            isFeatured ? 'flex-1' : 'md:col-span-2 sm:p-5'
          }`}
        >
          <p className="text-xs font-medium text-primary">{post.category}</p>
          <h3 className="mt-2 text-base font-semibold leading-snug text-card-foreground sm:text-lg">
            {post.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {post.excerpt}
          </p>
        </CardContent>
      </Card>
    </article>
  );
}
