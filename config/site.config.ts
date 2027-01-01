/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'WebTec Tailors',

  description: 'WordPress theme reviews, web design guides and freelance advice, cut to fit — from WebTec Tailors.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://webtectailors.com',

  contactEmail: 'info@webtectailors.com',

  categories: [
    {
      id: 'category-1',
      name: 'Theme Reviews',
      slug: 'theme-reviews',
      description: 'WordPress themes reviewed on real builds',
    },
    {
      id: 'category-2',
      name: 'Plugin Reviews',
      slug: 'plugin-reviews',
      description: 'Plugins reviewed on utility and bloat',
    },
    {
      id: 'category-3',
      name: 'Theme Comparisons',
      slug: 'theme-comparisons',
      description: 'Themes compared on speed, flexibility and price',
    },
    {
      id: 'category-4',
      name: 'Web Design Guides',
      slug: 'web-design-guides',
      description: 'Design decisions for working websites',
    },
    {
      id: 'category-5',
      name: 'Best WP Picks',
      slug: 'best-wp-picks',
      description: 'The WordPress stack we would pay for',
    },
  ],
};

/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
