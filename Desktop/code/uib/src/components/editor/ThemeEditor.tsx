import React from 'react'
import { useTheme } from '../../lib/theme-provider'
import { useEditorStore } from '../../store/editorStore'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Separator } from '../ui/separator'
import { 
  Palette, 
  X, 
  Download, 
  Upload,
  RotateCcw
} from 'lucide-react'

export default function ThemeEditor() {
  const {
    currentTheme,
    setTheme,
    updateTheme,
    resetTheme,
    tokens,
    exportThemeAsCSS,
    exportThemeAsTailwindConfig
  } = useTheme()
  
  const { toggleThemeEditor } = useEditorStore()

  const handleColorChange = (colorType: keyof typeof currentTheme, value: string) => {
    updateTheme({ [colorType]: value })
  }

  const handlePresetTheme = (themeName: string) => {
    setTheme(themeName)
  }

  const handleExportCSS = () => {
    const css = exportThemeAsCSS(currentTheme)
    const blob = new Blob([css], { type: 'text/css' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'theme.css'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleExportTailwind = () => {
    const config = exportThemeAsTailwindConfig(currentTheme)
    const blob = new Blob([config], { type: 'text/javascript' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'tailwind.config.js'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImportTheme = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const themeData = JSON.parse(e.target?.result as string)
          updateTheme(themeData)
        } catch (error) {
          console.error('Failed to import theme:', error)
        }
      }
      reader.readAsText(file)
    }
  }

  const handleExportTheme = () => {
    const themeData = JSON.stringify(currentTheme, null, 2)
    const blob = new Blob([themeData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'theme.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-background border border-gray-200 rounded-lg shadow-lg w-full max-w-4xl h-[80vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Palette className="h-6 w-6" />
              <h2 className="text-xl font-semibold">Theme Editor</h2>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleThemeEditor}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Theme Presets */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Preset Themes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {Object.entries(tokens.themes).map(([key, theme]) => (
                  <div
                    key={key}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      currentTheme.name === theme.name
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                    onClick={() => handlePresetTheme(key)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="flex space-x-1">
                        <div
                          className="w-4 h-4 rounded-full border"
                          style={{ backgroundColor: theme.primary }}
                        />
                        <div
                          className="w-4 h-4 rounded-full border"
                          style={{ backgroundColor: theme.secondary }}
                        />
                        <div
                          className="w-4 h-4 rounded-full border"
                          style={{ backgroundColor: theme.accent }}
                        />
                      </div>
                      <div>
                        <p className="font-medium">{theme.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {theme.primary} • {theme.secondary} • {theme.accent}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Color Customization */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Customize Colors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Primary Color</label>
                  <div className="flex items-center space-x-2 mt-1">
                    <input
                      type="color"
                      value={currentTheme.primary}
                      onChange={(e) => handleColorChange('primary', e.target.value)}
                      className="w-10 h-10 rounded border border-input cursor-pointer"
                    />
                    <Input
                      value={currentTheme.primary}
                      onChange={(e) => handleColorChange('primary', e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Secondary Color</label>
                  <div className="flex items-center space-x-2 mt-1">
                    <input
                      type="color"
                      value={currentTheme.secondary}
                      onChange={(e) => handleColorChange('secondary', e.target.value)}
                      className="w-10 h-10 rounded border border-input cursor-pointer"
                    />
                    <Input
                      value={currentTheme.secondary}
                      onChange={(e) => handleColorChange('secondary', e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Accent Color</label>
                  <div className="flex items-center space-x-2 mt-1">
                    <input
                      type="color"
                      value={currentTheme.accent}
                      onChange={(e) => handleColorChange('accent', e.target.value)}
                      className="w-10 h-10 rounded border border-input cursor-pointer"
                    />
                    <Input
                      value={currentTheme.accent}
                      onChange={(e) => handleColorChange('accent', e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Background Color</label>
                  <div className="flex items-center space-x-2 mt-1">
                    <input
                      type="color"
                      value={currentTheme.background}
                      onChange={(e) => handleColorChange('background', e.target.value)}
                      className="w-10 h-10 rounded border border-input cursor-pointer"
                    />
                    <Input
                      value={currentTheme.background}
                      onChange={(e) => handleColorChange('background', e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Foreground Color</label>
                  <div className="flex items-center space-x-2 mt-1">
                    <input
                      type="color"
                      value={currentTheme.foreground}
                      onChange={(e) => handleColorChange('foreground', e.target.value)}
                      className="w-10 h-10 rounded border border-input cursor-pointer"
                    />
                    <Input
                      value={currentTheme.foreground}
                      onChange={(e) => handleColorChange('foreground', e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Theme Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className="p-6 rounded-lg border"
                  style={{
                    backgroundColor: currentTheme.background,
                    color: currentTheme.foreground,
                  }}
                >
                  <h3
                    className="text-2xl font-bold mb-2"
                    style={{ color: currentTheme.primary }}
                  >
                    Sample Heading
                  </h3>
                  <p
                    className="mb-4"
                    style={{ color: currentTheme.secondary }}
                  >
                    This is a sample paragraph with secondary color text.
                  </p>
                  <button
                    className="px-4 py-2 rounded text-white font-medium"
                    style={{ backgroundColor: currentTheme.accent }}
                  >
                    Sample Button
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Export/Import */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Export & Import</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <Button onClick={handleExportCSS} variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export CSS
                  </Button>
                  <Button onClick={handleExportTailwind} variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export Tailwind
                  </Button>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <Button onClick={handleExportTheme} variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export Theme
                  </Button>
                  <div className="relative">
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImportTheme}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <Button variant="outline" size="sm" className="w-full">
                      <Upload className="mr-2 h-4 w-4" />
                      Import Theme
                    </Button>
                  </div>
                </div>

                <Separator />

                <Button onClick={resetTheme} variant="outline" size="sm" className="w-full">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset to Default
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Changes are applied in real-time
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={toggleThemeEditor}>
                Close
              </Button>
              <Button onClick={toggleThemeEditor}>
                Apply Theme
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
