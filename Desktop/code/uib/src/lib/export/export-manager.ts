import { CodeGenerator } from './code-generator'
import type { Project } from '../../store/editorStore'

export interface ExportOptions {
  format: 'react' | 'html' | 'vue' | 'svelte'
  includeStyles: boolean
  includeAnimations: boolean
  useTailwind: boolean
  useTypeScript: boolean
}

export class ExportManager {
  static exportProject(project: Project, options: ExportOptions = {
    format: 'react',
    includeStyles: true,
    includeAnimations: true,
    useTailwind: true,
    useTypeScript: true
  }) {
    const generator = new CodeGenerator(project, options)
    return generator.generateProject()
  }

  static downloadProject(project: Project, options: ExportOptions = {
    format: 'react',
    includeStyles: true,
    includeAnimations: true,
    useTailwind: true,
    useTypeScript: true
  }) {
    const { files } = this.exportProject(project, options)
    
    // Create a zip file (simplified - in production, use a proper zip library)
    // const projectName = project.name.toLowerCase().replace(/\s+/g, '-')
    
    // Download each file individually for now
    Object.entries(files).forEach(([filename, content]) => {
      const blob = new Blob([content], { 
        type: filename.endsWith('.json') ? 'application/json' :
              filename.endsWith('.js') || filename.endsWith('.tsx') || filename.endsWith('.ts') ? 'text/javascript' :
              filename.endsWith('.css') ? 'text/css' :
              filename.endsWith('.md') ? 'text/markdown' :
              'text/plain'
      })
      
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      a.style.display = 'none'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    })
  }

  static copyToClipboard(project: Project, options: ExportOptions = {
    format: 'react',
    includeStyles: true,
    includeAnimations: true,
    useTailwind: true,
    useTypeScript: true
  }) {
    const { files } = this.exportProject(project, options)
    const mainComponent = files[`src/components/${project.pages[0]?.name || 'Home'}.tsx`]
    
    if (mainComponent) {
      navigator.clipboard.writeText(mainComponent)
      return true
    }
    return false
  }

  static generatePreviewHTML(project: Project): string {
    const mainPage = project.pages[0]
    if (!mainPage) return ''

    const generateHTML = (component: any): string => {
      const { type, props, children, styles } = component
      
      // Convert styles to inline CSS
      const styleString = Object.entries(styles)
        .map(([key, value]) => `${key}: ${value}`)
        .join('; ')

      // Handle self-closing tags
      if (['img', 'input', 'br', 'hr'].includes(type)) {
        const propsString = Object.entries(props)
          .map(([key, value]) => `${key}="${value}"`)
          .join(' ')
        return `<${type} ${propsString} style="${styleString}" />`
      }

      // Handle text content
      if (['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span', 'button'].includes(type)) {
        const textContent = props.text || props.children || ''
        return `<${type} style="${styleString}">${textContent}</${type}>`
      }

      // Handle container elements
      const childrenHTML = children.map((child: any) => generateHTML(child)).join('\n')
      return `<${type} style="${styleString}">\n${childrenHTML}\n</${type}>`
    }

    const htmlContent = generateHTML(mainPage.rootComponent)
    
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${mainPage.meta.title || project.name}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { margin: 0; font-family: system-ui, sans-serif; }
        * { box-sizing: border-box; }
    </style>
</head>
<body>
    ${htmlContent}
</body>
</html>
    `.trim()
  }
}
