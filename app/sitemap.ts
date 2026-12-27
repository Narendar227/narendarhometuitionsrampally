import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://narendarhometuitions.com'
  const now = new Date()
  const routes = [
    { path: '', priority: 1 },
    { path: '/about', priority: 0.8 },
    { path: '/services', priority: 0.9 },
    { path: '/services-zones', priority: 0.9 },
    { path: '/subjects', priority: 0.8 },
    { path: '/why-choose-us', priority: 0.8 },
    { path: '/testimonials', priority: 0.6 },
    { path: '/faq', priority: 0.7 },
    { path: '/contact', priority: 0.8 },
    { path: '/join-parent', priority: 0.8 },
    { path: '/join-tutor', priority: 0.7 },
  ]

  return routes.map((route) => ({
    url: route.path ? `${baseUrl}${route.path}` : baseUrl,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: route.priority,
  }))
}
