import React, { useRef, useEffect } from 'react'
import type { ComponentNode } from '../../store/editorStore'
import { motionManager } from '../../lib/motion/presets'

interface ComponentRendererProps {
  component: ComponentNode
  isSelected: boolean
  isHovered: boolean
  onSelect: (id: string) => void
  onHover: (id: string | null) => void
  depth: number
  selectedComponentId: string | null
  hoveredComponentId: string | null
}

export default function ComponentRenderer({
  component,
  isSelected,
  isHovered,
  onSelect,
  onHover,
  depth,
  selectedComponentId,
  hoveredComponentId
}: ComponentRendererProps) {
  const elementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // Apply entrance animation if component has one
    if (component.animations?.onLoad && elementRef.current) {
      motionManager.play(elementRef.current, component.animations.onLoad)
    }
  }, [component.animations?.onLoad])

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onSelect(component.id)
  }

  const handleMouseEnter = () => {
    onHover(component.id)
    
    // Apply hover animation if component has one
    if (component.animations?.onHover && elementRef.current) {
      motionManager.play(elementRef.current, component.animations.onHover)
    }
  }

  const handleMouseLeave = () => {
    onHover(null)
  }

  const getComponentStyles = () => {
    const baseStyles: React.CSSProperties = {
      ...component.styles,
      position: 'relative',
      cursor: 'pointer',
      outline: isSelected ? '2px solid #3b82f6' : 'none',
      outlineOffset: '2px',
    }

    // Add hover styles
    if (isHovered) {
      baseStyles.boxShadow = '0 0 0 2px #3b82f6'
    }

    // Add selection styles
    if (isSelected) {
      baseStyles.boxShadow = '0 0 0 3px #3b82f6, 0 0 0 5px rgba(59, 130, 246, 0.3)'
    }

    return baseStyles
  }

  const renderComponent = () => {
    const Tag = component.type as keyof React.JSX.IntrinsicElements
    const props: any = {
      ...component.props,
      ref: elementRef,
      onClick: handleClick,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      style: getComponentStyles(),
      'data-component-id': component.id,
      'data-component-type': component.type,
    }

    // Handle text content for text elements
    if (component.type === 'p' || component.type === 'h1' || component.type === 'h2' || 
        component.type === 'h3' || component.type === 'h4' || component.type === 'h5' || 
        component.type === 'h6' || component.type === 'span') {
      return (
        <Tag {...props}>
          {component.props.text || component.props.children || 'Text'}
        </Tag>
      )
    }

    // Handle image elements
    if (component.type === 'img') {
      return (
        <Tag
          {...props}
          src={component.props.src || 'https://via.placeholder.com/300x200'}
          alt={component.props.alt || 'Image'}
        />
      )
    }

    // Handle button elements
    if (component.type === 'button') {
      return (
        <Tag {...props}>
          {component.props.text || component.props.children || 'Button'}
        </Tag>
      )
    }

    // Handle input elements
    if (component.type === 'input') {
      return (
        <Tag
          {...props}
          type={component.props.type || 'text'}
          placeholder={component.props.placeholder || 'Input'}
        />
      )
    }

    // Default div element
    return (
      <Tag {...props}>
        {component.children.map((child) => (
          <ComponentRenderer
            key={child.id}
            component={child}
            isSelected={selectedComponentId === child.id}
            isHovered={hoveredComponentId === child.id}
            onSelect={onSelect}
            onHover={onHover}
            depth={depth + 1}
            selectedComponentId={selectedComponentId}
            hoveredComponentId={hoveredComponentId}
          />
        ))}
      </Tag>
    )
  }

  return (
    <>
      {renderComponent()}
      
      {/* Selection Overlay */}
      {isSelected && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            outline: '2px solid #3b82f6',
            outlineOffset: '2px',
            zIndex: 1000,
          }}
        >
          {/* Resize Handles */}
          <div className="resize-handle resize-handle-nw" />
          <div className="resize-handle resize-handle-ne" />
          <div className="resize-handle resize-handle-sw" />
          <div className="resize-handle resize-handle-se" />
          <div className="resize-handle resize-handle-n" />
          <div className="resize-handle resize-handle-s" />
          <div className="resize-handle resize-handle-w" />
          <div className="resize-handle resize-handle-e" />
        </div>
      )}

      {/* Component Label */}
      {isHovered && (
        <div
          className="absolute -top-6 left-0 bg-primary text-primary-foreground text-xs px-2 py-1 rounded pointer-events-none z-50"
          style={{ zIndex: 1001 }}
        >
          {component.metadata.name} ({component.type})
        </div>
      )}
    </>
  )
}
