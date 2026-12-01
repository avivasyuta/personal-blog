import { BlogPostPage, blogPostMetadata, blogPostStaticParams, type BlogPostParams } from '@/src/components/pages/blog';

export const generateStaticParams = blogPostStaticParams;

export function generateMetadata(props: BlogPostParams) {
  return blogPostMetadata('ru', props);
}

export default function RussianBlogPostPage({ params }: BlogPostParams) {
  return (
    <BlogPostPage
      locale="ru"
      params={params}
    />
  );
}
