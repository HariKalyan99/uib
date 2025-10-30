import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { deepClone, generateId } from '../lib/utils'

export interface ComponentNode {
  id: string
  type: string
  props: Record<string, any>
  children: ComponentNode[]
  styles: Record<string, any>
  responsiveStyles: {
    mobile: Record<string, any>
    tablet: Record<string, any>
    desktop: Record<string, any>
  }
  animations?: {
    onLoad?: string
    onHover?: string
    onScroll?: string
  }
  metadata: {
    name: string
    description?: string
    category: string
    isLocked?: boolean
    isHidden?: boolean
  }
}

export interface Project {
  id: string
  name: string
  description?: string
  pages: Page[]
  currentPageId: string
  theme: string
  settings: {
    breakpoints: {
      mobile: number
      tablet: number
      desktop: number
    }
    gridSize: number
    snapToGrid: boolean
    showGrid: boolean
    showRulers: boolean
  }
  assets: Asset[]
  createdAt: string
  updatedAt: string
}

export interface Page {
  id: string
  name: string
  path: string
  rootComponent: ComponentNode
  meta: {
    title: string
    description: string
    keywords: string[]
  }
}

export interface Asset {
  id: string
  name: string
  type: 'image' | 'video' | 'audio' | 'document'
  url: string
  size: number
  dimensions?: {
    width: number
    height: number
  }
  uploadedAt: string
}

export interface HistoryState {
  past: Project[]
  present: Project
  future: Project[]
}

export interface EditorState {
  // Project state
  project: Project | null
  isLoading: boolean
  error: string | null
  
  // UI state
  selectedComponentId: string | null
  hoveredComponentId: string | null
  activeBreakpoint: 'mobile' | 'tablet' | 'desktop'
  zoom: number
  canvasPosition: { x: number; y: number }
  
  // Panel states
  isSidebarOpen: boolean
  isInspectorOpen: boolean
  isComponentLibraryOpen: boolean
  isThemeEditorOpen: boolean
  
  // History
  history: HistoryState
  canUndo: boolean
  canRedo: boolean
  
  // Actions
  setProject: (project: Project) => void
  updateProject: (updates: Partial<Project>) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  
  // Component actions
  selectComponent: (id: string | null) => void
  hoverComponent: (id: string | null) => void
  addComponent: (component: ComponentNode, parentId?: string) => void
  updateComponent: (id: string, updates: Partial<ComponentNode>) => void
  deleteComponent: (id: string) => void
  duplicateComponent: (id: string) => void
  moveComponent: (id: string, newParentId: string, newIndex: number) => void
  
  // UI actions
  setActiveBreakpoint: (breakpoint: 'mobile' | 'tablet' | 'desktop') => void
  setZoom: (zoom: number) => void
  setCanvasPosition: (position: { x: number; y: number }) => void
  
  // Panel actions
  toggleSidebar: () => void
  toggleInspector: () => void
  toggleComponentLibrary: () => void
  toggleThemeEditor: () => void
  
  // History actions
  undo: () => void
  redo: () => void
  saveHistory: () => void
  
  // Utility actions
  reset: () => void
  exportProject: () => string
  importProject: (projectData: string) => void
}

const initialProject: Project = {
  id: generateId(),
  name: 'Untitled Project',
  description: '',
  pages: [
    {
      id: generateId(),
      name: 'Home',
      path: '/',
      rootComponent: {
        id: generateId(),
        type: 'div',
        props: {},
        children: [],
        styles: {
          minHeight: '100vh',
          backgroundColor: '#ffffff',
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
  currentPageId: '',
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

const initialState: EditorState = {
  project: null,
  isLoading: false,
  error: null,
  selectedComponentId: null,
  hoveredComponentId: null,
  activeBreakpoint: 'desktop',
  zoom: 1,
  canvasPosition: { x: 0, y: 0 },
  isSidebarOpen: true,
  isInspectorOpen: true,
  isComponentLibraryOpen: true,
  isThemeEditorOpen: false,
  history: {
    past: [],
    present: initialProject,
    future: [],
  },
  canUndo: false,
  canRedo: false,
  setProject: () => {},
  updateProject: () => {},
  setLoading: () => {},
  setError: () => {},
  selectComponent: () => {},
  hoverComponent: () => {},
  addComponent: () => {},
  updateComponent: () => {},
  deleteComponent: () => {},
  duplicateComponent: () => {},
  moveComponent: () => {},
  setActiveBreakpoint: () => {},
  setZoom: () => {},
  setCanvasPosition: () => {},
  toggleSidebar: () => {},
  toggleInspector: () => {},
  toggleComponentLibrary: () => {},
  toggleThemeEditor: () => {},
  undo: () => {},
  redo: () => {},
  saveHistory: () => {},
  reset: () => {},
  exportProject: () => '',
  importProject: () => {},
}

export const useEditorStore = create<EditorState>()(
  devtools(
    (set, get) => ({
      ...initialState,
      
      setProject: (project) => {
        set({ project })
      },
      
      updateProject: (updates) => {
        const { project } = get()
        if (project) {
          const updatedProject = { ...project, ...updates, updatedAt: new Date().toISOString() }
          set({ project: updatedProject })
        }
      },
      
      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
      
      selectComponent: (id) => set({ selectedComponentId: id }),
      hoverComponent: (id) => set({ hoveredComponentId: id }),
      
      addComponent: (component, parentId) => {
        const { project } = get()
        if (!project) return
        
        const newProject = deepClone(project)
        const currentPage = newProject.pages.find(p => p.id === newProject.currentPageId)
        if (!currentPage) return
        
        if (parentId) {
          // Add to specific parent
          const addToParent = (node: ComponentNode): boolean => {
            if (node.id === parentId) {
              node.children.push(component)
              return true
            }
            return node.children.some(child => addToParent(child))
          }
          addToParent(currentPage.rootComponent)
        } else {
          // Add to root
          currentPage.rootComponent.children.push(component)
        }
        
        set({ project: newProject })
        get().saveHistory()
      },
      
      updateComponent: (id, updates) => {
        const { project } = get()
        if (!project) return
        
        const newProject = deepClone(project)
        const currentPage = newProject.pages.find(p => p.id === newProject.currentPageId)
        if (!currentPage) return
        
        const updateNode = (node: ComponentNode): boolean => {
          if (node.id === id) {
            Object.assign(node, updates)
            return true
          }
          return node.children.some(child => updateNode(child))
        }
        
        updateNode(currentPage.rootComponent)
        set({ project: newProject })
        get().saveHistory()
      },
      
      deleteComponent: (id) => {
        const { project } = get()
        if (!project) return
        
        const newProject = deepClone(project)
        const currentPage = newProject.pages.find(p => p.id === newProject.currentPageId)
        if (!currentPage) return
        
        const removeFromParent = (node: ComponentNode): boolean => {
          const index = node.children.findIndex(child => child.id === id)
          if (index !== -1) {
            node.children.splice(index, 1)
            return true
          }
          return node.children.some(child => removeFromParent(child))
        }
        
        removeFromParent(currentPage.rootComponent)
        set({ project: newProject, selectedComponentId: null })
        get().saveHistory()
      },
      
      duplicateComponent: (id) => {
        const { project } = get()
        if (!project) return
        
        const newProject = deepClone(project)
        const currentPage = newProject.pages.find(p => p.id === newProject.currentPageId)
        if (!currentPage) return
        
        const duplicateNode = (node: ComponentNode, parent: ComponentNode): boolean => {
          if (node.id === id) {
            const duplicated = deepClone(node)
            duplicated.id = generateId()
            duplicated.metadata.name += ' (Copy)'
            // Recursively update child IDs
            const updateIds = (child: ComponentNode) => {
              child.id = generateId()
              child.children.forEach(updateIds)
            }
            updateIds(duplicated)
            parent.children.push(duplicated)
            return true
          }
          return node.children.some(child => duplicateNode(child, node))
        }
        
        const findAndDuplicate = (node: ComponentNode): boolean => {
          return node.children.some(child => duplicateNode(child, node)) || 
                 node.children.some(child => findAndDuplicate(child))
        }
        
        findAndDuplicate(currentPage.rootComponent)
        set({ project: newProject })
        get().saveHistory()
      },
      
      moveComponent: (id, newParentId, newIndex) => {
        const { project } = get()
        if (!project) return
        
        const newProject = deepClone(project)
        const currentPage = newProject.pages.find(p => p.id === newProject.currentPageId)
        if (!currentPage) return
        
        // Find and remove component
        let componentToMove: ComponentNode | null = null
        const removeFromParent = (node: ComponentNode): boolean => {
          const index = node.children.findIndex(child => child.id === id)
          if (index !== -1) {
            componentToMove = node.children.splice(index, 1)[0]
            return true
          }
          return node.children.some(child => removeFromParent(child))
        }
        
        removeFromParent(currentPage.rootComponent)
        
        if (componentToMove) {
          // Add to new parent
          const addToParent = (node: ComponentNode): boolean => {
            if (node.id === newParentId) {
              node.children.splice(newIndex, 0, componentToMove!)
              return true
            }
            return node.children.some(child => addToParent(child))
          }
          addToParent(currentPage.rootComponent)
        }
        
        set({ project: newProject })
        get().saveHistory()
      },
      
      setActiveBreakpoint: (breakpoint) => set({ activeBreakpoint: breakpoint }),
      setZoom: (zoom) => set({ zoom: Math.max(0.1, Math.min(3, zoom)) }),
      setCanvasPosition: (position) => set({ canvasPosition: position }),
      
      toggleSidebar: () => set(state => ({ isSidebarOpen: !state.isSidebarOpen })),
      toggleInspector: () => set(state => ({ isInspectorOpen: !state.isInspectorOpen })),
      toggleComponentLibrary: () => set(state => ({ isComponentLibraryOpen: !state.isComponentLibraryOpen })),
      toggleThemeEditor: () => set(state => ({ isThemeEditorOpen: !state.isThemeEditorOpen })),
      
      saveHistory: () => {
        const { project, history } = get()
        if (!project) return
        
        const newHistory = {
          past: [...history.past, history.present],
          present: deepClone(project),
          future: [],
        }
        
        set({
          history: newHistory,
          canUndo: newHistory.past.length > 0,
          canRedo: false,
        })
      },
      
      undo: () => {
        const { history } = get()
        if (history.past.length === 0) return
        
        const newHistory = {
          past: history.past.slice(0, -1),
          present: history.past[history.past.length - 1],
          future: [history.present, ...history.future],
        }
        
        set({
          history: newHistory,
          project: newHistory.present,
          canUndo: newHistory.past.length > 0,
          canRedo: true,
        })
      },
      
      redo: () => {
        const { history } = get()
        if (history.future.length === 0) return
        
        const newHistory = {
          past: [...history.past, history.present],
          present: history.future[0],
          future: history.future.slice(1),
        }
        
        set({
          history: newHistory,
          project: newHistory.present,
          canUndo: true,
          canRedo: newHistory.future.length > 0,
        })
      },
      
      reset: () => set(initialState),
      
      exportProject: () => {
        const { project } = get()
        return project ? JSON.stringify(project, null, 2) : ''
      },
      
      importProject: (projectData) => {
        try {
          const project = JSON.parse(projectData)
          set({ project })
        } catch (error) {
          set({ error: 'Failed to import project: Invalid JSON' })
        }
      },
    }),
    {
      name: 'editor-store',
    }
  )
)
