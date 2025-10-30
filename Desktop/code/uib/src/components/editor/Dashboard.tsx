import { useEffect } from 'react'
import { useEditorStore } from '../../store/editorStore'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import Canvas from './Canvas'
import Inspector from './Inspector'
import ComponentLibrary from './ComponentLibrary'
import ThemeEditor from './ThemeEditor'
import { ErrorBoundary } from '../ErrorBoundary'

export default function Dashboard() {
  const {
    project,
    setProject,
    isSidebarOpen,
    isInspectorOpen,
    isComponentLibraryOpen,
    isThemeEditorOpen,
  } = useEditorStore()

  // Initialize project if none exists
  useEffect(() => {
    if (!project) {
      // Create initial project
      const initialProject = {
        id: 'project-1',
        name: 'Untitled Project',
        description: '',
        pages: [
          {
            id: 'page-1',
            name: 'Home',
            path: '/',
            rootComponent: {
              id: 'root-1',
              type: 'div',
              props: {},
              children: [],
              styles: {
                minHeight: '100vh',
                backgroundColor: '#ffffff',
                padding: '20px',
              },
              responsiveStyles: {
                mobile: {},
                tablet: {},
                desktop: {},
              },
              metadata: {
                name: 'Root Container',
                category: 'layout',
              },
            },
            meta: {
              title: 'Home',
              description: '',
              keywords: [],
            },
          },
        ],
        currentPageId: 'page-1',
        theme: 'classic',
        settings: {
          breakpoints: {
            mobile: 375,
            tablet: 768,
            desktop: 1024,
          },
          gridSize: 8,
          snapToGrid: true,
          showGrid: true,
          showRulers: true,
        },
        assets: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      setProject(initialProject)
    }
  }, [project, setProject])

  return (
    <ErrorBoundary>
      <div className="flex h-screen w-screen overflow-hidden">
        {/* Sidebar */}
        {isSidebarOpen && (
          <div className="w-64 border-r border-gray-200 bg-white">
            <Sidebar />
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex flex-1 flex-col">
          {/* Topbar */}
          <div className="h-14 border-b border-gray-200 bg-white">
            <Topbar />
          </div>

          {/* Canvas and Panels */}
          <div className="flex flex-1 overflow-hidden">
            {/* Canvas */}
            <div className="flex-1 relative">
              <Canvas />
            </div>

            {/* Right Panels */}
            <div className="flex flex-col w-80 border-l border-gray-200 bg-white h-full">
              {/* Inspector */}
              {isInspectorOpen && (
                <div className="flex-1 border-b border-gray-200 min-h-0">
                  <Inspector />
                </div>
              )}

              {/* Component Library */}
              {isComponentLibraryOpen && (
                <div className="flex-1 min-h-0">
                  <ComponentLibrary />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Theme Editor Modal */}
        {isThemeEditorOpen && <ThemeEditor />}
      </div>
    </ErrorBoundary>
  )
}
