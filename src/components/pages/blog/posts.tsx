'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PostSearch } from '@/src/components/shared/posts-search';
import { Complexity, PostsFilter } from '@/src/types';
import { PostSnippet, PostSnippetSkeleton } from '@/src/components/shared/post-snippet';
import type { Locale } from '@/src/i18n/locales';
import { dictionaries } from '@/src/i18n/dictionaries';
import { cn } from '@/src/lib/utils';
import { usePosts } from './usePosts';

const skeletonCount = 6;

function PostsSkeleton() {
  return (
    <ul
      aria-hidden
      className="grid grid-cols-1 gap-5 md:grid-cols-2"
    >
      {Array.from({ length: skeletonCount }, (_, index) => (
        <li key={index}>
          <PostSnippetSkeleton />
        </li>
      ))}
    </ul>
  );
}

// The static HTML of the blog, until the filter can be read from the URL in the browser
export function PostsFallback({ locale }: { locale: Locale }) {
  return (
    <div
      aria-busy
      inert
      className="flex flex-col gap-8"
    >
      <PostSearch
        value={{ query: '', tags: [] }}
        onChange={() => {}}
        locale={locale}
      />

      <PostsSkeleton />
    </div>
  );
}

export function Posts({ locale }: { locale: Locale }) {
  const strings = dictionaries[locale].blog;
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filter, setFilter] = useState<PostsFilter>({
    query: searchParams.get('query') ?? '',
    complexity: (searchParams.get('complexity') as Complexity) ?? undefined,
    tags: searchParams.get('tags') ? searchParams.get('tags')!.split(',') : [],
  });
  const [availableTags, setAvailableTags] = useState<string[]>([]);

  const handleFilterChange = (newFilter: PostsFilter) => {
    setFilter(newFilter);

    const params = new URLSearchParams();
    if (newFilter.query) {
      params.set('query', newFilter.query);
    }

    if (newFilter.complexity) {
      params.set('complexity', newFilter.complexity);
    }

    if (newFilter.tags && newFilter.tags.length > 0) {
      params.set('tags', newFilter.tags.join(','));
    }

    router.replace(`?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    fetch('/api/tags')
      .then((r) => r.json())
      .then(setAvailableTags)
      .catch(() => {});
  }, []);

  const { posts, isLoading, error } = usePosts(filter, strings.fetchError);

  return (
    <div
      aria-busy={isLoading}
      className="flex flex-col gap-8"
    >
      <PostSearch
        value={filter}
        onChange={handleFilterChange}
        availableTags={availableTags}
        locale={locale}
      />

      {isLoading && posts.length === 0 && <PostsSkeleton />}

      {error && <p className="text-center text-sm text-text-error mt-6">{error}</p>}

      {posts.length === 0 && !isLoading && (
        <p className="text-text-tertiary text-sm py-8 text-center">{strings.noPosts}</p>
      )}

      {/* While a new filter loads, the previous cards stay in place, only dimmed */}
      <ul
        className={cn(
          'grid grid-cols-1 gap-5 transition-opacity duration-200 md:grid-cols-2',
          isLoading && 'opacity-50'
        )}
      >
        {posts.map((post) => (
          <li key={post.slug}>
            <PostSnippet
              post={post}
              locale={locale}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
