import { BlogPostPage, blogPostMetadata, blogPostStaticParams, type BlogPostParams } from '@/src/components/pages/blog';

export const generateStaticParams = blogPostStaticParams;

export function generateMetadata(props: BlogPostParams) {
  return blogPostMetadata('en', props);
}

export default function EnglishBlogPostPage({ params }: BlogPostParams) {
  return (
    <BlogPostPage
      locale="en"
      params={params}
    />
  );
}
