import React from 'react'
import { useEditorStore } from '../../store/editorStore'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { 
  Settings, 
  Type, 
  Palette, 
  Layout, 
  Zap,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  MousePointer
} from 'lucide-react'

export default function Inspector() {
  const {
    project,
    selectedComponentId,
    activeBreakpoint,
    updateComponent,
    addComponent,
    selectComponent,
    toggleInspector
  } = useEditorStore()

  const selectedComponent = React.useMemo(() => {
    if (!project || !selectedComponentId) {
      return null
    }
    
    const findComponent = (component: any): any => {
      if (component.id === selectedComponentId) return component
      for (const child of component.children || []) {
        const found = findComponent(child)
        if (found) return found
      }
      return null
    }
    
    const currentPage = project.pages.find(page => page.id === project.currentPageId)
    return currentPage ? findComponent(currentPage.rootComponent) : null
  }, [project, selectedComponentId])

  // const handleStyleChange = (property: string, value: string) => {
  //   if (!selectedComponent || !selectedComponentId) return
    
  //   const newStyles = {
  //     ...selectedComponent.styles,
  //     [property]: value
  //   }
    
  //   updateComponent(selectedComponentId, { styles: newStyles })
  // }

  const handleResponsiveStyleChange = (property: string, value: string) => {
    if (!selectedComponent || !selectedComponentId) return
    
    const newResponsiveStyles = {
      ...selectedComponent.responsiveStyles,
      [activeBreakpoint]: {
        ...selectedComponent.responsiveStyles[activeBreakpoint],
        [property]: value
      }
    }
    
    updateComponent(selectedComponentId, { responsiveStyles: newResponsiveStyles })
  }

  const handlePropChange = (property: string, value: string) => {
    if (!selectedComponent || !selectedComponentId) return
    
    const newProps = {
      ...selectedComponent.props,
      [property]: value
    }
    
    updateComponent(selectedComponentId, { props: newProps })
  }

  const handleMetadataChange = (property: string, value: any) => {
    if (!selectedComponent || !selectedComponentId) return
    
    const newMetadata = {
      ...selectedComponent.metadata,
      [property]: value
    }
    
    updateComponent(selectedComponentId, { metadata: newMetadata })
  }

  if (!selectedComponent) {
    return (
      <div className="flex flex-col h-full">
        <div className="p-4 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Inspector</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleInspector}
              className="h-8 w-8"
            >
              ×
            </Button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
          <div className="text-center text-muted-foreground mb-6">
            <Settings className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Select a component to edit its properties</p>
            <div className="mt-4 p-2 bg-gray-100 rounded text-xs text-left">
              <div>Project: {project ? '✓' : '✗'}</div>
              <div>Selected ID: {selectedComponentId || 'none'}</div>
              <div>Current Page: {project?.currentPageId || 'none'}</div>
              <div>Root Children: {project?.pages.find(p => p.id === project.currentPageId)?.rootComponent.children.length || 0}</div>
              <Button 
                size="sm" 
                variant="outline" 
                className="mt-2 w-full"
                onClick={() => {
                  const currentPage = project?.pages.find(p => p.id === project.currentPageId)
                  if (currentPage) {
                    selectComponent(currentPage.rootComponent.id)
                  }
                }}
              >
                Select Root Component
              </Button>
            </div>
          </div>
          
          {/* Quick Add Components */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Quick Add Components</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={() => {
                  const textComponent = {
                    id: `text-${Date.now()}`,
                    type: 'p',
                    props: { text: 'New Text' },
                    children: [],
                    styles: {
                      fontSize: '16px',
                      color: '#000000',
                      margin: '8px',
                      padding: '12px',
                      backgroundColor: '#f0f0f0',
                      border: '1px solid #ccc',
                      borderRadius: '4px',
                      minHeight: '40px',
                    },
                    responsiveStyles: { mobile: {}, tablet: {}, desktop: {} },
                    metadata: { name: 'Text Component', category: 'text' },
                  }
                  console.log('Adding text component:', textComponent)
                  addComponent(textComponent)
                  console.log('Component added, new count:', project?.pages.find(p => p.id === project.currentPageId)?.rootComponent.children.length)
                }}
              >
                <Type className="mr-2 h-4 w-4" />
                Add Text
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={() => {
                  const buttonComponent = {
                    id: `button-${Date.now()}`,
                    type: 'button',
                    props: { text: 'New Button' },
                    children: [],
                    styles: {
                      padding: '12px 20px',
                      backgroundColor: '#3b82f6',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      margin: '8px',
                      minHeight: '40px',
                      display: 'inline-block',
                    },
                    responsiveStyles: { mobile: {}, tablet: {}, desktop: {} },
                    metadata: { name: 'Button Component', category: 'interactive' },
                  }
                  addComponent(buttonComponent)
                }}
              >
                <MousePointer className="mr-2 h-4 w-4" />
                Add Button
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={() => {
                  const containerComponent = {
                    id: `container-${Date.now()}`,
                    type: 'div',
                    props: {},
                    children: [],
                    styles: {
                      padding: '20px',
                      backgroundColor: '#f9fafb',
                      border: '2px dashed #9ca3af',
                      borderRadius: '8px',
                      minHeight: '120px',
                      margin: '8px',
                      position: 'relative',
                    },
                    responsiveStyles: { mobile: {}, tablet: {}, desktop: {} },
                    metadata: { name: 'Container', category: 'layout' },
                  }
                  addComponent(containerComponent)
                }}
              >
                <Layout className="mr-2 h-4 w-4" />
                Add Container
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const currentStyles = {
    ...selectedComponent.styles,
    ...selectedComponent.responsiveStyles[activeBreakpoint]
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border flex-shrink-0">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Inspector</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleInspector}
            className="h-8 w-8"
          >
            ×
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          {selectedComponent.metadata.name} ({selectedComponent.type})
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        {/* Component Info */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center">
              <Settings className="mr-2 h-4 w-4" />
              Component Info
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Name</label>
              <Input
                value={selectedComponent.metadata.name}
                onChange={(e) => handleMetadataChange('name', e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Type</label>
              <Input
                value={selectedComponent.type}
                disabled
                className="mt-1"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant={selectedComponent.metadata.isLocked ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleMetadataChange('isLocked', !selectedComponent.metadata.isLocked)}
                className="flex-1"
              >
                {selectedComponent.metadata.isLocked ? <Lock className="mr-2 h-4 w-4" /> : <Unlock className="mr-2 h-4 w-4" />}
                {selectedComponent.metadata.isLocked ? 'Locked' : 'Unlocked'}
              </Button>
              <Button
                variant={selectedComponent.metadata.isHidden ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleMetadataChange('isHidden', !selectedComponent.metadata.isHidden)}
                className="flex-1"
              >
                {selectedComponent.metadata.isHidden ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                {selectedComponent.metadata.isHidden ? 'Hidden' : 'Visible'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Content Properties */}
        {(selectedComponent.type === 'p' || selectedComponent.type === 'h1' || 
          selectedComponent.type === 'h2' || selectedComponent.type === 'h3' || 
          selectedComponent.type === 'h4' || selectedComponent.type === 'h5' || 
          selectedComponent.type === 'h6' || selectedComponent.type === 'span' ||
          selectedComponent.type === 'button') && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center">
                <Type className="mr-2 h-4 w-4" />
                Content
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Text</label>
                <Input
                  value={selectedComponent.props.text || selectedComponent.props.children || ''}
                  onChange={(e) => handlePropChange('text', e.target.value)}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Layout Properties */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center">
              <Layout className="mr-2 h-4 w-4" />
              Layout
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Width</label>
                <Input
                  value={currentStyles.width || ''}
                  onChange={(e) => handleResponsiveStyleChange('width', e.target.value)}
                  placeholder="auto"
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Height</label>
                <Input
                  value={currentStyles.height || ''}
                  onChange={(e) => handleResponsiveStyleChange('height', e.target.value)}
                  placeholder="auto"
                  className="mt-1"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Margin</label>
                <Input
                  value={currentStyles.margin || ''}
                  onChange={(e) => handleResponsiveStyleChange('margin', e.target.value)}
                  placeholder="0"
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Padding</label>
                <Input
                  value={currentStyles.padding || ''}
                  onChange={(e) => handleResponsiveStyleChange('padding', e.target.value)}
                  placeholder="0"
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Display</label>
              <select
                value={currentStyles.display || 'block'}
                onChange={(e) => handleResponsiveStyleChange('display', e.target.value)}
                className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm"
              >
                <option value="block">Block</option>
                <option value="inline">Inline</option>
                <option value="inline-block">Inline Block</option>
                <option value="flex">Flex</option>
                <option value="grid">Grid</option>
                <option value="none">None</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Visual Properties */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center">
              <Palette className="mr-2 h-4 w-4" />
              Visual
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Background</label>
                <Input
                  value={currentStyles.backgroundColor || ''}
                  onChange={(e) => handleResponsiveStyleChange('backgroundColor', e.target.value)}
                  placeholder="#ffffff"
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Color</label>
                <Input
                  value={currentStyles.color || ''}
                  onChange={(e) => handleResponsiveStyleChange('color', e.target.value)}
                  placeholder="#000000"
                  className="mt-1"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Border Radius</label>
                <Input
                  value={currentStyles.borderRadius || ''}
                  onChange={(e) => handleResponsiveStyleChange('borderRadius', e.target.value)}
                  placeholder="0"
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Border</label>
                <Input
                  value={currentStyles.border || ''}
                  onChange={(e) => handleResponsiveStyleChange('border', e.target.value)}
                  placeholder="none"
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Box Shadow</label>
              <Input
                value={currentStyles.boxShadow || ''}
                onChange={(e) => handleResponsiveStyleChange('boxShadow', e.target.value)}
                placeholder="none"
                className="mt-1"
              />
            </div>
          </CardContent>
        </Card>

        {/* Typography */}
        {(selectedComponent.type === 'p' || selectedComponent.type === 'h1' || 
          selectedComponent.type === 'h2' || selectedComponent.type === 'h3' || 
          selectedComponent.type === 'h4' || selectedComponent.type === 'h5' || 
          selectedComponent.type === 'h6' || selectedComponent.type === 'span' ||
          selectedComponent.type === 'button') && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center">
                <Type className="mr-2 h-4 w-4" />
                Typography
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-medium text-muted-foreground">Font Size</label>
                  <Input
                    value={currentStyles.fontSize || ''}
                    onChange={(e) => handleResponsiveStyleChange('fontSize', e.target.value)}
                    placeholder="16px"
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground">Font Weight</label>
                  <select
                    value={currentStyles.fontWeight || 'normal'}
                    onChange={(e) => handleResponsiveStyleChange('fontWeight', e.target.value)}
                    className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm"
                  >
                    <option value="normal">Normal</option>
                    <option value="bold">Bold</option>
                    <option value="100">100</option>
                    <option value="200">200</option>
                    <option value="300">300</option>
                    <option value="400">400</option>
                    <option value="500">500</option>
                    <option value="600">600</option>
                    <option value="700">700</option>
                    <option value="800">800</option>
                    <option value="900">900</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Text Align</label>
                <select
                  value={currentStyles.textAlign || 'left'}
                  onChange={(e) => handleResponsiveStyleChange('textAlign', e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm"
                >
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                  <option value="justify">Justify</option>
                </select>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Animations */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center">
              <Zap className="mr-2 h-4 w-4" />
              Animations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">On Load</label>
              <select
                value={selectedComponent.animations?.onLoad || ''}
                onChange={(e) => {
                  const newAnimations = {
                    ...selectedComponent.animations,
                    onLoad: e.target.value || undefined
                  }
                  updateComponent(selectedComponentId!, { animations: newAnimations })
                }}
                className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm"
              >
                <option value="">None</option>
                <option value="fade-in">Fade In</option>
                <option value="slide-up">Slide Up</option>
                <option value="slide-down">Slide Down</option>
                <option value="scale-in">Scale In</option>
                <option value="bounce-in">Bounce In</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">On Hover</label>
              <select
                value={selectedComponent.animations?.onHover || ''}
                onChange={(e) => {
                  const newAnimations = {
                    ...selectedComponent.animations,
                    onHover: e.target.value || undefined
                  }
                  updateComponent(selectedComponentId!, { animations: newAnimations })
                }}
                className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm"
              >
                <option value="">None</option>
                <option value="hover-lift">Hover Lift</option>
                <option value="hover-scale">Hover Scale</option>
                <option value="hover-glow">Hover Glow</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
