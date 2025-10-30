import { useEditorStore } from '../../store/editorStore'
import { ExportManager } from '../../lib/export/export-manager'
import { Button } from '../ui/button'
import { Separator } from '../ui/separator'
import { 
  Undo, 
  Redo, 
  Save, 
  Download,
  Settings,
  Eye,
  Smartphone,
  Tablet,
  Monitor,
  Grid,
  Ruler,
  ZoomIn,
  ZoomOut,
  RotateCcw
} from 'lucide-react'

export default function Topbar() {
  const {
    project,
    canUndo,
    canRedo,
    activeBreakpoint,
    zoom,
    undo,
    redo,
    setActiveBreakpoint,
    setZoom,
    updateProject,
    toggleSidebar,
    toggleInspector,
    toggleComponentLibrary,
    toggleThemeEditor
  } = useEditorStore()

  const handleSave = () => {
    if (project) {
      localStorage.setItem('uib-project', JSON.stringify(project))
      console.log('Project saved to localStorage')
    }
  }

  const handlePreview = () => {
    if (!project) return
    
    const previewHTML = ExportManager.generatePreviewHTML(project)
    const previewWindow = window.open('', '_blank')
    if (previewWindow) {
      previewWindow.document.write(previewHTML)
    }
  }

  const handleExport = () => {
    if (!project) return
    
    ExportManager.downloadProject(project, {
      format: 'react',
      includeStyles: true,
      includeAnimations: true,
      useTailwind: true,
      useTypeScript: true
    })
  }

  const toggleGrid = () => {
    if (!project) return
    updateProject({
      settings: {
        ...project.settings,
        showGrid: !project.settings.showGrid
      }
    })
  }

  const toggleRulers = () => {
    if (!project) return
    updateProject({
      settings: {
        ...project.settings,
        showRulers: !project.settings.showRulers
      }
    })
  }

  const resetZoom = () => {
    setZoom(1)
  }

  return (
    <div className="flex items-center justify-between h-full px-4">
      {/* Left Section */}
      <div className="flex items-center space-x-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="h-8 w-8"
        >
          ☰
        </Button>
        
        <Separator orientation="vertical" className="h-6" />
        
        {/* Undo/Redo */}
        <Button
          variant="ghost"
          size="icon"
          onClick={undo}
          disabled={!canUndo}
          className="h-8 w-8"
        >
          <Undo className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={redo}
          disabled={!canRedo}
          className="h-8 w-8"
        >
          <Redo className="h-4 w-4" />
        </Button>
        
        <Separator orientation="vertical" className="h-6" />
        
        {/* Save */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleSave}
          className="h-8"
        >
          <Save className="mr-2 h-4 w-4" />
          Save
        </Button>
      </div>

      {/* Center Section - Breakpoint Controls */}
      <div className="flex items-center space-x-1">
        <Button
          variant={activeBreakpoint === 'mobile' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveBreakpoint('mobile')}
          className="h-8"
        >
          <Smartphone className="h-4 w-4" />
        </Button>
        <Button
          variant={activeBreakpoint === 'tablet' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveBreakpoint('tablet')}
          className="h-8"
        >
          <Tablet className="h-4 w-4" />
        </Button>
        <Button
          variant={activeBreakpoint === 'desktop' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveBreakpoint('desktop')}
          className="h-8"
        >
          <Monitor className="h-4 w-4" />
        </Button>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-2">
        {/* View Controls */}
        <Button
          variant={project?.settings.showGrid ? 'default' : 'ghost'}
          size="icon"
          onClick={toggleGrid}
          className="h-8 w-8"
        >
          <Grid className="h-4 w-4" />
        </Button>
        <Button
          variant={project?.settings.showRulers ? 'default' : 'ghost'}
          size="icon"
          onClick={toggleRulers}
          className="h-8 w-8"
        >
          <Ruler className="h-4 w-4" />
        </Button>
        
        <Separator orientation="vertical" className="h-6" />
        
        {/* Zoom Controls */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setZoom(Math.max(0.1, zoom - 0.1))}
          className="h-8 w-8"
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
        <span className="text-sm font-medium min-w-[3rem] text-center">
          {Math.round(zoom * 100)}%
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setZoom(Math.min(3, zoom + 0.1))}
          className="h-8 w-8"
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={resetZoom}
          className="h-8 w-8"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        
        <Separator orientation="vertical" className="h-6" />
        
        {/* Action Buttons */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handlePreview}
          className="h-8"
        >
          <Eye className="mr-2 h-4 w-4" />
          Preview
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleExport}
          className="h-8"
        >
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
        
        <Separator orientation="vertical" className="h-6" />
        
        {/* Panel Toggles */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleInspector}
          className="h-8 w-8"
        >
          <Settings className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleComponentLibrary}
          className="h-8 w-8"
        >
          <Grid className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleThemeEditor}
          className="h-8 w-8"
        >
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
