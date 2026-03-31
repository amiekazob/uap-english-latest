"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

const SITE_TITLE = "Dept. of English | UAP"

export function SiteChrome() {
  const pathname = usePathname()

  useEffect(() => {
    document.title = SITE_TITLE
  }, [pathname])

  return null
}

