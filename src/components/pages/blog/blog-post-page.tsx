import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FiArrowLeft, FiExternalLink } from 'react-icons/fi';
import { getPostBySlug, getAllPostSlugs } from '@/src/lib/posts';
import { getAuthor } from '@/src/lib/authors';
import { MDXContent } from '@/src/components/shared/mdx-content';
import { ComplexityBadge, complexityAccent } from '@/src/components/shared/complexity-badge';
import { PageBanner } from '@/src/components/shared/page-banner';
import { TableOfContents } from '@/src/components/shared/table-of-contents';
import { headingsOf } from '@/src/lib/headings';
import { formatPostDate } from '@/src/lib/format-date';
import { dictionaries } from '@/src/i18n/dictionaries';
import { defaultLocale, localizedAlternates, localizedPath, openGraphLocales, type Locale } from '@/src/i18n/locales';

export type BlogPostParams = {
  params: Promise<{ slug: string }>;
};

export function blogPostStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function blogPostMetadata(locale: Locale, { params }: BlogPostParams): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: dictionaries[locale].blog.post.notFound };
  }

  const path = `/blog/${slug}`;
  const alternates = localizedAlternates(locale, path);

  const author = getAuthor(post.author);

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: author.name, url: author.url }],
    alternates: {
      ...alternates,
      // Posts are written in English only, so search engines should show the English page
      canonical: localizedPath(defaultLocale, path),
    },
    openGraph: {
      locale: openGraphLocales[locale],
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [author.url],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  };
}

export async function BlogPostPage({ locale, params }: BlogPostParams & { locale: Locale }) {
  const strings = dictionaries[locale].blog.post;
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const postDate = formatPostDate(post.date, locale);

  const headings = post.isMdx ? headingsOf(post.content) : [];
  const accent = complexityAccent(post.complexity);
  const author = getAuthor(post.author);

  return (
    <>
      <PageBanner accent={accent}>
        <div className="flex flex-col gap-6">
          <Link
            href={localizedPath(locale, '/blog')}
            className="showcase-reveal group inline-flex w-fit items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
            style={{ '--i': 0 } as CSSProperties}
          >
            <FiArrowLeft
              size={14}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            {strings.allPosts}
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-16">
            <div className="flex flex-col gap-6">
              <h1
                className="showcase-reveal text-4xl leading-[1.05] font-bold tracking-tight text-white text-balance md:text-6xl xl:text-7xl"
                style={{ '--i': 1 } as CSSProperties}
              >
                {post.title}
              </h1>

              {post.excerpt && (
                <p
                  className="showcase-reveal max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl"
                  style={{ '--i': 2 } as CSSProperties}
                >
                  {post.excerpt}
                </p>
              )}
            </div>

            <dl
              className="showcase-reveal flex flex-col gap-5 rounded-3xl border border-white/15 bg-white/10 p-6 text-sm"
              style={{ '--i': 3 } as CSSProperties}
            >
              {post.complexity && (
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-white/60">{strings.difficulty}</dt>
                  <dd>
                    <ComplexityBadge
                      complexity={post.complexity}
                      locale={locale}
                    />
                  </dd>
                </div>
              )}

              <div className="flex items-center justify-between gap-4">
                <dt className="text-white/60">{strings.author}</dt>
                <dd>
                  <a
                    href={author.url}
                    target="_blank"
                    rel="noopener noreferrer author"
                    className="inline-flex items-center gap-1.5 font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                  >
                    {author.name}
                  </a>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="text-white/60">{strings.published}</dt>
                <dd className="font-medium text-white">
                  <time dateTime={post.date}>{postDate}</time>
                </dd>
              </div>

              {post.tags && post.tags.length > 0 && (
                <div className="flex items-start justify-between gap-4">
                  <dt className="pt-0.5 text-white/60">{strings.topics}</dt>
                  <dd className="flex flex-wrap justify-end gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-xs text-white"
                      >
                        #{tag}
                      </span>
                    ))}
                  </dd>
                </div>
              )}

              {post.original_url && (
                <a
                  href={post.original_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full white-pill px-6 text-sm font-semibold text-black"
                >
                  <FiExternalLink size={16} />
                  {strings.openOnLeetCode}
                </a>
              )}
            </dl>
          </div>
        </div>
      </PageBanner>

      <div
        className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-16 px-4 pb-24 md:px-8 md:pb-32 lg:grid-cols-[minmax(0,1fr)_16rem]"
        style={{ '--accent': accent } as CSSProperties}
      >
        <article
          lang={defaultLocale}
          className="min-w-0 max-w-3xl"
        >
          {strings.contentLanguageNote && (
            <p
              lang={locale}
              className="mb-8 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text-secondary"
            >
              {strings.contentLanguageNote}
            </p>
          )}

          {post.isMdx ? (
            <MDXContent source={post.content} />
          ) : (
            <div
              className="prose prose-invert max-w-none prose-headings:tracking-tight prose-a:text-primary"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          )}
        </article>

        {headings.length > 1 && (
          <aside className="hidden lg:block">
            <TableOfContents
              headings={headings}
              label={strings.onThisPage}
            />
          </aside>
        )}
      </div>
    </>
  );
}
