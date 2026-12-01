import { BlogPage, blogMetadata } from '@/src/components/pages/blog';

export const metadata = blogMetadata('en');

export default function EnglishBlogPage() {
  return <BlogPage locale="en" />;
}
