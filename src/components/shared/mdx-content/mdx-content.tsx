import type { ReactNode } from 'react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';
import remarkGfm from 'remark-gfm';
import { FiLink } from 'react-icons/fi';
import { Tabs, Tab } from '@/src/components/ui/tabs';
import { CodeBlock } from '@/src/components/shared/code-block';
import { MDXImage } from './mdx-image';
import { slugify, textOf } from '@/src/lib/headings';

const components = {
  Tabs,
  Tab,
  pre: CodeBlock,
  img: MDXImage,
  h2: SectionHeading,
};

// An anchor on every section, so the post's table of contents can link to it, plus a link to it that shows on hover
function SectionHeading({ children }: { children?: ReactNode }) {
  const id = slugify(textOf(children));

  return (
    <h2
      id={id}
      className="group"
    >
      {children}
      <a
        href={`#${id}`}
        aria-label="Link to this section"
        className="ml-2 inline-flex align-middle text-text-tertiary no-underline opacity-0 transition-opacity group-hover:opacity-100 hover:text-(--accent) focus-visible:opacity-100"
      >
        <FiLink size="0.75em" />
      </a>
    </h2>
  );
}

type MDXContentProps = {
  source: string;
};

export function MDXContent({ source }: MDXContentProps) {
  return (
    <div className="prose prose-invert max-w-none prose-headings:scroll-mt-24">
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            // GitHub-flavoured Markdown: tables, strikethrough, task lists
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              [
                rehypePrettyCode,
                {
                  theme: 'vitesse-dark',
                  keepBackground: false,
                  // Run plain fences through the highlighter too, so they get the same block styles
                  defaultLang: 'plaintext',
                },
              ],
            ],
          },
        }}
      />
    </div>
  );
}
