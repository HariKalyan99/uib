import {
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  defaultDropAnimationSideEffects,
} from '@dnd-kit/core'
import type {
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  DropAnimation,
  Modifier,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
  rectSortingStrategy,
  arrayMove,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

// Custom modifiers for drag overlay positioning
const adjustTranslate: Modifier = ({ transform }) => {
  return {
    ...transform,
    y: transform.y - 5,
  }
}

const dropAnimationConfig: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0.5',
      },
    },
  }),
}

// Custom sensors for better touch and pointer handling
export function useCustomSensors() {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  return sensors
}

// Drag overlay configuration
export const customDragOverlayConfig = {
  dropAnimation: dropAnimationConfig,
  modifiers: [adjustTranslate],
}

// Sortable item hook with custom styling
export function useSortableItem(id: string) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return {
    attributes,
    listeners,
    setNodeRef,
    style,
    isDragging,
  }
}

// Utility functions for drag and drop operations
export function findItemById(items: any[], id: string): any | null {
  for (const item of items) {
    if (item.id === id) {
      return item
    }
    if (item.children) {
      const found = findItemById(item.children, id)
      if (found) return found
    }
  }
  return null
}

export function removeItemById(items: any[], id: string): any[] {
  return items.filter(item => {
    if (item.id === id) {
      return false
    }
    if (item.children) {
      item.children = removeItemById(item.children, id)
    }
    return true
  })
}

export function insertItemAt(items: any[], item: any, index: number): any[] {
  const newItems = [...items]
  newItems.splice(index, 0, item)
  return newItems
}

export function moveItemToParent(
  items: any[],
  itemId: string,
  newParentId: string,
  newIndex: number
): any[] {
  // Find and remove the item
  const item = findItemById(items, itemId)
  if (!item) return items

  const itemsWithoutItem = removeItemById(items, itemId)

  // Find the new parent and insert the item
  const insertIntoParent = (parentItems: any[]): any[] => {
    return parentItems.map(parent => {
      if (parent.id === newParentId) {
        return {
          ...parent,
          children: insertItemAt(parent.children || [], item, newIndex)
        }
      }
      if (parent.children) {
        return {
          ...parent,
          children: insertIntoParent(parent.children)
        }
      }
      return parent
    })
  }

  return insertIntoParent(itemsWithoutItem)
}

// Drag and drop context configuration
export function createDragDropConfig(
  onDragEnd: (event: DragEndEvent) => void,
  onDragOver?: (event: DragOverEvent) => void,
  onDragStart?: (event: DragStartEvent) => void
) {
  const sensors = useCustomSensors()
  
  return {
    sensors,
    onDragStart,
    onDragOver,
    onDragEnd,
  }
}

// Sortable context configuration
export function createSortableConfig(
  items: string[],
  strategy = verticalListSortingStrategy
) {
  return {
    items,
    strategy,
  }
}

// Utility for creating drag data
export function createDragData(type: string, data: any) {
  return {
    type,
    data,
    timestamp: Date.now(),
  }
}

// Utility for validating drop targets
export function canDropOnTarget(
  activeId: string,
  overId: string,
  items: any[]
): boolean {
  // Prevent dropping on self
  if (activeId === overId) return false

  // Prevent dropping on children
  const activeItem = findItemById(items, activeId)
  if (activeItem && findItemById(activeItem.children || [], overId)) {
    return false
  }

  return true
}

// Utility for getting drop position
export function getDropPosition(
  event: DragEndEvent,
  items: any[]
): { parentId: string | null; index: number } {
  const { over } = event

  if (!over) {
    return { parentId: null, index: 0 }
  }

  // If dropping on a container, add to the end
  if (over.data.current?.isContainer) {
    return { parentId: over.id as string, index: -1 }
  }

  // If dropping on an item, insert before it
  const overItem = findItemById(items, over.id as string)
  if (overItem) {
    // Find parent of the over item
    const findParent = (parentItems: any[], targetId: string): any | null => {
      for (const item of parentItems) {
        if (item.children) {
          const found = item.children.find((child: any) => child.id === targetId)
          if (found) return item
          const parent = findParent(item.children, targetId)
          if (parent) return parent
        }
      }
      return null
    }

    const parent = findParent(items, over.id as string)
    const parentId = parent ? parent.id : null
    const index = parent ? parent.children.findIndex((child: any) => child.id === over.id) : 0

    return { parentId, index }
  }

  return { parentId: null, index: 0 }
}

// Export all utilities
export {
  DragOverlay,
  SortableContext,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
  rectSortingStrategy,
  arrayMove,
  useSortable,
  CSS,
}
export type {
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
}
