/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'WebTec Tailors',

  description: 'WordPress theme reviews, web design guides and freelance advice, cut to fit — from WebTec Tailors.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://webtectailors.com',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Theme & Template Reviews',
      slug: 'theme-reviews',
      description: 'Theme & Template Reviews articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Web Design Guides',
      slug: 'web-design-guides',
      description: 'Web Design Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Freelance & Client Work',
      slug: 'client-work',
      description: 'Freelance & Client Work articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Plugin Reviews',
      slug: 'plugin-reviews',
      description: 'Plugin Reviews articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Design Trends',
      slug: 'design-trends',
      description: 'Design Trends articles and buying advice',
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
