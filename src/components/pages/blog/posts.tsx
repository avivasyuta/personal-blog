'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PostSearch } from '@/src/components/shared/posts-search';
import { Complexity, PostsFilter } from '@/src/types';
import { PostSnippet } from '@/src/components/shared/post-snippet';
import { Loader } from '@/src/components/ui/loader';
import type { Locale } from '@/src/i18n/locales';
import { dictionaries } from '@/src/i18n/dictionaries';
import { usePosts } from './usePosts';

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
    <div className="flex flex-col gap-8">
      <PostSearch
        value={filter}
        onChange={handleFilterChange}
        availableTags={availableTags}
        locale={locale}
      />

      {isLoading && <Loader />}

      {error && <p className="text-center text-sm text-text-error mt-6">{error}</p>}

      {posts.length === 0 && !isLoading && (
        <p className="text-text-tertiary text-sm py-8 text-center">{strings.noPosts}</p>
      )}

      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
