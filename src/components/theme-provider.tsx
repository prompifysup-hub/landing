import * as React from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { THEME_MODE } from '@/prompify-settings'

/** Puts "light" or "dark" on <html>: always the mode Prompify set from the chosen style (THEME_MODE). */
export function ThemeProvider({ children, ...props }: React.ComponentProps<typeof NextThemesProvider>) {
    return (
        <NextThemesProvider
            attribute="class"
            forcedTheme={THEME_MODE}
            disableTransitionOnChange
            {...props}>
            {children}
        </NextThemesProvider>
    )
}
