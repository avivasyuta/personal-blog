import { BlogPage, blogMetadata } from '@/src/components/pages/blog';

export const metadata = blogMetadata('ru');

export default function RussianBlogPage() {
  return <BlogPage locale="ru" />;
}
