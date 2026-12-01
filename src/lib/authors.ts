import type { Author } from '@/src/types';

export const defaultAuthorId = 'aleksei-ivasiuta';

const authors: Record<string, Author> = {
  'aleksei-ivasiuta': {
    name: 'Aleksei Ivasiuta',
    url: 'https://www.linkedin.com/in/avivasyuta',
  },
  'denis-kolpakov': {
    name: 'Denis Kolpakov',
    url: 'https://www.linkedin.com/in/tifongod/',
  },
};

/**
 * Resolves the `author` id from a post's frontmatter. Posts without an author, or with an unknown one,
 * are attributed to the blog's owner.
 */
export function getAuthor(id?: string): Author {
  return (id && authors[id]) || authors[defaultAuthorId];
}
