import React, { createContext, useContext, useEffect, useState } from 'react'
import designTokens from '../tokens/design-tokens.json'

export interface Theme {
  name: string
  primary: string
  secondary: string
  accent: string
  background: string
  foreground: string
}

export interface DesignTokens {
  colors: Record<string, Record<string, string>>
  spacing: Record<string, string>
  typography: {
    fontSizes: Record<string, string>
    fontWeights: Record<string, string>
    lineHeights: Record<string, string>
  }
  borderRadius: Record<string, string>
  shadows: Record<string, string>
  zIndex: Record<string, string>
  breakpoints: Record<string, string>
  themes: Record<string, Theme>
}

interface ThemeContextType {
  currentTheme: Theme
  setTheme: (themeName: string) => void
  tokens: DesignTokens
  updateTheme: (theme: Partial<Theme>) => void
  resetTheme: () => void
  exportThemeAsCSS: (theme: Theme) => string
  exportThemeAsTailwindConfig: (theme: Theme) => string
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

interface ThemeProviderProps {
  children: React.ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(designTokens.themes.classic)
  const [tokens] = useState<DesignTokens>(designTokens as DesignTokens)

  useEffect(() => {
    // Apply theme to CSS custom properties
    const root = document.documentElement
    root.style.setProperty('--primary', currentTheme.primary)
    root.style.setProperty('--secondary', currentTheme.secondary)
    root.style.setProperty('--accent', currentTheme.accent)
    root.style.setProperty('--background', currentTheme.background)
    root.style.setProperty('--foreground', currentTheme.foreground)
  }, [currentTheme])

  const setTheme = (themeName: string) => {
    const theme = tokens.themes[themeName]
    if (theme) {
      setCurrentTheme(theme)
      localStorage.setItem('uib-theme', themeName)
    }
  }

  const updateTheme = (themeUpdates: Partial<Theme>) => {
    const updatedTheme = { ...currentTheme, ...themeUpdates }
    setCurrentTheme(updatedTheme)
    localStorage.setItem('uib-custom-theme', JSON.stringify(updatedTheme))
  }

  const resetTheme = () => {
    const savedTheme = localStorage.getItem('uib-theme')
    if (savedTheme && tokens.themes[savedTheme]) {
      setCurrentTheme(tokens.themes[savedTheme])
    } else {
      setCurrentTheme(tokens.themes.classic)
    }
    localStorage.removeItem('uib-custom-theme')
  }

  useEffect(() => {
    // Load saved theme on mount
    const savedTheme = localStorage.getItem('uib-theme')
    const customTheme = localStorage.getItem('uib-custom-theme')
    
    if (customTheme) {
      try {
        const parsed = JSON.parse(customTheme)
        setCurrentTheme(parsed)
      } catch {
        // Fallback to saved theme or default
        if (savedTheme && tokens.themes[savedTheme]) {
          setCurrentTheme(tokens.themes[savedTheme])
        }
      }
    } else if (savedTheme && tokens.themes[savedTheme]) {
      setCurrentTheme(tokens.themes[savedTheme])
    }
  }, [tokens.themes])

  const value: ThemeContextType = {
    currentTheme,
    setTheme,
    tokens,
    updateTheme,
    resetTheme,
    exportThemeAsCSS,
    exportThemeAsTailwindConfig,
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export function exportThemeAsCSS(theme: Theme): string {
  return `
:root {
  --primary: ${theme.primary};
  --secondary: ${theme.secondary};
  --accent: ${theme.accent};
  --background: ${theme.background};
  --foreground: ${theme.foreground};
}
  `.trim()
}

export function exportThemeAsTailwindConfig(theme: Theme): string {
  return `
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '${theme.primary}',
          foreground: '${theme.foreground}',
        },
        secondary: {
          DEFAULT: '${theme.secondary}',
          foreground: '${theme.foreground}',
        },
        accent: {
          DEFAULT: '${theme.accent}',
          foreground: '${theme.foreground}',
        },
        background: '${theme.background}',
        foreground: '${theme.foreground}',
      },
    },
  },
}
  `.trim()
}
