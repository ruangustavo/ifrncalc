import type { MetadataRoute } from "next"

import { siteConfig } from "@/config/site"

import { GUIDE as ATTENDANCE_GUIDE } from "./faltas/guide"
import { GUIDE } from "./prova-final/guide"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url

  return [
    {
      url: baseUrl,
      lastModified: "2026-11-23",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/calculadora`,
      lastModified: "2026-11-20",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}${GUIDE.path}`,
      lastModified: GUIDE.modified,
    },
    {
      url: `${baseUrl}${ATTENDANCE_GUIDE.path}`,
      lastModified: ATTENDANCE_GUIDE.modified,
    },
  ]
}
