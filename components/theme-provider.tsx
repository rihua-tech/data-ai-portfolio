'use client'

import * as React from 'react'
import { usePathname } from 'next/navigation'
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
  useTheme,
} from 'next-themes'

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider {...props}>
      <BrowserThemeColor />
      {children}
    </NextThemesProvider>
  )
}

function BrowserThemeColor() {
  const { resolvedTheme } = useTheme()
  const pathname = usePathname()

  React.useLayoutEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (meta && resolvedTheme) meta.content = resolvedTheme === 'dark' ? '#211b19' : '#f8f5ef'
  }, [pathname, resolvedTheme])

  return null
}
