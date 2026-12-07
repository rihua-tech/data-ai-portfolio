import type { MetadataRoute } from "next"
import { getSiteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()
  const projectRoutes = [
    "/projects/seattle-building-permit-analytics",
    "/projects/civiclens-rag-nyc311",
    "/projects/hillstrom-marketing-ab-testing",
    "/projects/financial-complaint-auto-routing-nlp",
    "/projects/nyc-311-service-requests-lakehouse",
    "/projects/cloud-flight-fare-pipeline",
  ]

  return [
    {
      url: new URL("/", siteUrl).toString(),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectRoutes.map((route) => ({
      url: new URL(route, siteUrl).toString(),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]
}
