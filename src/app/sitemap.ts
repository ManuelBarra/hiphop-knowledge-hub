import type { MetadataRoute } from 'next'

const BASE_URL = 'https://hiphop-knowledge-hub.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { url: BASE_URL, priority: 1.0 },
    { url: `${BASE_URL}/doforlove`, priority: 0.9 },
    { url: `${BASE_URL}/tools/bar-counter`, priority: 0.8 },
    { url: `${BASE_URL}/tools/freestyle`, priority: 0.8 },
    { url: `${BASE_URL}/graffiti`, priority: 0.8 },
    { url: `${BASE_URL}/hiphop-heads`, priority: 0.7 },
    { url: `${BASE_URL}/blog`, priority: 0.7 },
    { url: `${BASE_URL}/leaderboard`, priority: 0.6 },
    { url: `${BASE_URL}/games`, priority: 0.6 },
    { url: `${BASE_URL}/resources`, priority: 0.6 },
    { url: `${BASE_URL}/pricing`, priority: 0.5 },
    { url: `${BASE_URL}/doforlove/mcing`, priority: 0.7 },
    { url: `${BASE_URL}/doforlove/djing`, priority: 0.7 },
    { url: `${BASE_URL}/doforlove/breaking`, priority: 0.7 },
    { url: `${BASE_URL}/doforlove/graffiti`, priority: 0.7 },
    { url: `${BASE_URL}/doforlove/knowledge`, priority: 0.7 },
    { url: `${BASE_URL}/doforlove/production`, priority: 0.7 },
  ]

  return staticRoutes.map(({ url, priority }) => ({
    url,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority,
  }))
}
