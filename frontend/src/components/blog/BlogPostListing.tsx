'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { blogCategories, blogPosts } from '@/data/blog';
import { BlogArticleCard } from './BlogArticleCard';
import { Button } from '@/components/ui/button';

export function BlogPostListing() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase();
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === 'all' || post.category === activeCategory;
    const matchesSearch =
      normalizedSearch.length === 0 ||
      `${post.title} ${post.excerpt} ${post.category}`
        .toLocaleLowerCase()
        .includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      aria-labelledby="all-posts-heading"
      className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2
          id="all-posts-heading"
          className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl"
        >
          All Posts
        </h2>

        <div className="flex min-w-0 flex-col gap-2 sm:flex-row">
          <div className="relative min-w-0 flex-1 sm:w-48">
            <label htmlFor="blog-search" className="sr-only">
              Search article previews
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-500"
            />
            <input
              id="blog-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search articles"
              className="input-style h-10 pl-9"
            />
          </div>

          <label className="flex h-10 min-w-0 items-center rounded-lg border border-input bg-card px-3 text-sm text-gray-700">
            <span className="sr-only">Filter articles by category</span>
            <select
              value={activeCategory}
              onChange={(event) => setActiveCategory(event.target.value)}
              className="min-w-0 bg-transparent outline-none"
            >
              <option value="all">All categories</option>
              {blogCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          {(searchTerm || activeCategory !== 'all') && (
            <Button
              variant="outline"
              colorScheme="neutral"
              size="sm"
              type="button"
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('all');
              }}
              className="h-10 shrink-0 rounded-lg border border-gray-300 px-3 text-gray-700 transition-colors hover:bg-gray-100"
            >
              Clear filters
            </Button>
          )}
        </div>
      </div>

      <p className="mt-3 text-sm text-gray-600" aria-live="polite">
        Showing {filteredPosts.length}{' '}
        {filteredPosts.length === 1 ? 'article preview' : 'article previews'}
      </p>

      {filteredPosts.length > 0 ? (
        <div className="mt-5 space-y-4">
          {filteredPosts.map((post) => (
            <BlogArticleCard key={post.id} post={post} variant="list" />
          ))}
        </div>
      ) : (
        <p
          role="status"
          className="mt-5 rounded-lg border border-gray-200 bg-gray-50 p-6 text-sm text-gray-700"
        >
          No article previews match those filters. Try a different search or
          category.
        </p>
      )}
    </section>
  );
}
