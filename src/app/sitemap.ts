import type { MetadataRoute } from 'next'
import connectDB from '@/lib/mongodb'
import Product from '@/models/Product'
import { SITE_URL } from '@/lib/site'

// প্রতি ঘণ্টায় নতুন করে তৈরি হবে, যাতে নতুন পণ্য Google-এ যায়
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${SITE_URL}/shop`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/new-arrivals`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/flash-sale`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7,
    },
    ...['contact', 'returns', 'terms', 'privacy'].map((slug) => ({
      url: `${SITE_URL}/${slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ]

  try {
    await connectDB()
    const products = await Product.find({ isActive: true })
      .select('slug updatedAt')
      .lean<{ slug: string; updatedAt?: Date }[]>()

    for (const p of products) {
      pages.push({
        url: `${SITE_URL}/product/${p.slug}`,
        lastModified: p.updatedAt ?? new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
      })
    }
  } catch (err) {
    // ডাটাবেস না পেলেও sitemap যেন ভেঙে না যায়
    console.error('[sitemap] product fetch failed:', err)
  }

  return pages
}
