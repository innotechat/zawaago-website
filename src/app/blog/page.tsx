import { Metadata } from 'next';
import BlogHero from '@/components/sections/blog-hero';
import AllPosts from '@/components/sections/all-posts';
import Newsletter from '@/components/sections/newsletter';

export const metadata: Metadata = {
  title: 'Blog - Zawaago Consulting',
  description: 'Insights, trends, and expert advice on business strategy, digital transformation, and operational excellence.',
  openGraph: {
    title: 'Blog - Zawaago Consulting',
    description: 'Insights, trends, and expert advice on business strategy, digital transformation, and operational excellence.',
    url: '/blog',
  },
};

export default function BlogPage() {
  return (
    <div>
      <BlogHero />
      <AllPosts />
      <Newsletter />
    </div>
  );
}