import React, { useRef, useEffect } from 'react'
import { useEditorStore } from '../../store/editorStore'
import { motionManager } from '../../lib/motion/presets'
import ComponentRenderer from './ComponentRenderer'

export default function Canvas() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const {
    project,
    selectedComponentId,
    hoveredComponentId,
    activeBreakpoint,
    zoom,
    canvasPosition,
    selectComponent,
    hoverComponent,
    setCanvasPosition
  } = useEditorStore()

  const currentPage = project?.pages.find(page => page.id === project.currentPageId)

  useEffect(() => {
    // Initialize motion manager
    motionManager.setReducedMotion(false)
  }, [])

  const handleCanvasClick = (e: React.MouseEvent) => {
    // Deselect component when clicking on empty canvas
    if (e.target === e.currentTarget) {
      selectComponent(null)
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    // Handle canvas panning with middle mouse button
    if (e.buttons === 4) { // Middle mouse button
      const deltaX = e.movementX
      const deltaY = e.movementY
      setCanvasPosition({
        x: canvasPosition.x + deltaX,
        y: canvasPosition.y + deltaY
      })
    }
  }

  const getCanvasStyle = () => {
    const breakpointWidths = {
      mobile: 375,
      tablet: 768,
      desktop: 1024
    }

    const width = breakpointWidths[activeBreakpoint]
    const scaledWidth = width * zoom

    return {
      width: `${scaledWidth}px`,
      minHeight: '100%',
      transform: `translate(${canvasPosition.x}px, ${canvasPosition.y}px)`,
      transformOrigin: 'top left',
    }
  }

  const getGridStyle = () => {
    if (!project?.settings.showGrid) return { display: 'none' }
    
    const gridSize = project.settings.gridSize * zoom
    return {
      backgroundImage: `
        linear-gradient(to right, #e5e7eb 1px, transparent 1px),
        linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
      `,
      backgroundSize: `${gridSize}px ${gridSize}px`,
      opacity: 0.5,
    }
  }

  if (!currentPage) {
    return (
      <div className="flex items-center justify-center h-full bg-muted/20">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">
            No Page Selected
          </h3>
          <p className="text-sm text-muted-foreground">
            Select a page from the sidebar to start editing
          </p>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={canvasRef}
      className="relative h-full w-full overflow-auto bg-muted/20"
      onClick={handleCanvasClick}
      onMouseMove={handleMouseMove}
    >
      {/* Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={getGridStyle()}
      />
      
      {/* Canvas Container */}
      <div className="flex justify-center p-8">
        <div
          className="relative bg-white shadow-lg border border-gray-200 rounded-lg overflow-hidden"
          style={getCanvasStyle()}
        >
          {/* Rulers */}
          {project?.settings.showRulers && (
            <>
              {/* Top Ruler */}
              <div className="absolute -top-6 left-0 right-0 h-6 bg-gray-100 border-b border-gray-300 flex items-center text-xs text-gray-600">
                <div className="absolute left-0 right-0 top-0 h-full bg-gradient-to-r from-transparent via-gray-300 to-transparent opacity-30" />
                <span className="ml-2">0</span>
                <span className="ml-16">100px</span>
                <span className="ml-16">200px</span>
                <span className="ml-16">300px</span>
                <span className="ml-16">400px</span>
                <span className="ml-16">500px</span>
                <span className="ml-16">600px</span>
                <span className="ml-16">700px</span>
                <span className="ml-16">800px</span>
                <span className="ml-16">900px</span>
                <span className="ml-16">1000px</span>
              </div>
              
              {/* Left Ruler */}
              <div className="absolute -left-6 top-0 bottom-0 w-6 bg-gray-100 border-r border-gray-300 flex flex-col items-center text-xs text-gray-600">
                <span className="mt-2">0</span>
                <span className="mt-16">100px</span>
                <span className="mt-16">200px</span>
                <span className="mt-16">300px</span>
                <span className="mt-16">400px</span>
                <span className="mt-16">500px</span>
                <span className="mt-16">600px</span>
                <span className="mt-16">700px</span>
                <span className="mt-16">800px</span>
                <span className="mt-16">900px</span>
                <span className="mt-16">1000px</span>
              </div>
            </>
          )}

          {/* Component Tree */}
          <ComponentRenderer
            component={currentPage.rootComponent}
            isSelected={selectedComponentId === currentPage.rootComponent.id}
            isHovered={hoveredComponentId === currentPage.rootComponent.id}
            onSelect={selectComponent}
            onHover={hoverComponent}
            depth={0}
            selectedComponentId={selectedComponentId}
            hoveredComponentId={hoveredComponentId}
          />
        </div>
      </div>

      {/* Canvas Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col space-y-2">
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-2 flex flex-col space-y-1">
          <button
            onClick={() => setCanvasPosition({ x: 0, y: 0 })}
            className="px-3 py-1 text-xs bg-primary text-primary-foreground rounded hover:bg-primary/90"
          >
            Center
          </button>
          <button
            onClick={() => setCanvasPosition({ x: canvasPosition.x, y: canvasPosition.y - 50 })}
            className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded hover:bg-secondary/80"
          >
            ↑
          </button>
          <div className="flex space-x-1">
            <button
              onClick={() => setCanvasPosition({ x: canvasPosition.x - 50, y: canvasPosition.y })}
              className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded hover:bg-secondary/80"
            >
              ←
            </button>
            <button
              onClick={() => setCanvasPosition({ x: canvasPosition.x + 50, y: canvasPosition.y })}
              className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded hover:bg-secondary/80"
            >
              →
            </button>
          </div>
          <button
            onClick={() => setCanvasPosition({ x: canvasPosition.x, y: canvasPosition.y + 50 })}
            className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded hover:bg-secondary/80"
          >
            ↓
          </button>
        </div>
      </div>
    </div>
  )
}
