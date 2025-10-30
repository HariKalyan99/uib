import React from 'react'
import { useEditorStore } from '../../store/editorStore'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Separator } from '../ui/separator'
import { 
  FileText, 
  Layers, 
  Palette, 
  Image, 
  FolderOpen,
  Save,
  Download,
  Upload
} from 'lucide-react'

export default function Sidebar() {
  const { 
    project, 
    updateProject,
    toggleSidebar,
    exportProject 
  } = useEditorStore()

  const handleProjectNameChange = (name: string) => {
    if (project) {
      updateProject({ name })
    }
  }

  const handleSave = () => {
    // Save to localStorage
    if (project) {
      localStorage.setItem('uib-project', JSON.stringify(project))
      console.log('Project saved to localStorage')
    }
  }

  const handleExport = () => {
    const projectData = exportProject()
    const blob = new Blob([projectData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${project?.name || 'project'}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target?.result as string
        try {
          const projectData = JSON.parse(content)
          updateProject(projectData)
        } catch (error) {
          console.error('Failed to import project:', error)
        }
      }
      reader.readAsText(file)
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Project Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Project</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="h-8 w-8"
          >
            ×
          </Button>
        </div>
        
        <div className="space-y-2">
          <input
            type="text"
            value={project?.name || ''}
            onChange={(e) => handleProjectNameChange(e.target.value)}
            className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm"
            placeholder="Project name"
          />
          <textarea
            value={project?.description || ''}
            onChange={(e) => updateProject({ description: e.target.value })}
            className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm resize-none"
            placeholder="Project description"
            rows={2}
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4 space-y-2">
        <Button variant="ghost" className="w-full justify-start">
          <FileText className="mr-2 h-4 w-4" />
          Pages
        </Button>
        <Button variant="ghost" className="w-full justify-start">
          <Layers className="mr-2 h-4 w-4" />
          Components
        </Button>
        <Button variant="ghost" className="w-full justify-start">
          <Palette className="mr-2 h-4 w-4" />
          Themes
        </Button>
        <Button variant="ghost" className="w-full justify-start">
          <Image className="mr-2 h-4 w-4" />
          Assets
        </Button>
        <Button variant="ghost" className="w-full justify-start">
          <FolderOpen className="mr-2 h-4 w-4" />
          Templates
        </Button>
      </div>

      <Separator />

      {/* Project Actions */}
      <div className="p-4 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <Button onClick={handleSave} size="sm">
            <Save className="mr-2 h-4 w-4" />
            Save
          </Button>
          <Button onClick={handleExport} variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
        
        <div className="relative">
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <Button variant="outline" size="sm" className="w-full">
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
        </div>
      </div>

      {/* Project Info */}
      <div className="p-4 border-t border-gray-200">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Project Info</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-xs text-muted-foreground space-y-1">
              <div>Pages: {project?.pages.length || 0}</div>
              <div>Components: {project?.pages.reduce((acc, page) => {
                const countComponents = (node: any): number => {
                  return 1 + (node.children?.reduce((childAcc: number, child: any) => 
                    childAcc + countComponents(child), 0) || 0)
                }
                return acc + countComponents(page.rootComponent)
              }, 0) || 0}</div>
              <div>Assets: {project?.assets.length || 0}</div>
              <div>Last saved: {project?.updatedAt ? new Date(project.updatedAt).toLocaleDateString() : 'Never'}</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
