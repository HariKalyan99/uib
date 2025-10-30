import React from 'react'
import type { Project, ComponentNode } from '../../store/editorStore'

export interface ExportOptions {
  format: 'react' | 'html' | 'vue' | 'svelte'
  includeStyles: boolean
  includeAnimations: boolean
  useTailwind: boolean
  useTypeScript: boolean
}

export class CodeGenerator {
  private project: Project
  private options: ExportOptions

  constructor(project: Project, options: ExportOptions) {
    this.project = project
    this.options = options
  }

  generateComponent(component: ComponentNode, depth = 0): string {
    const { styles, responsiveStyles, metadata } = component

    // Generate component name
    const componentName = this.sanitizeComponentName(metadata.name)

    // Generate props interface
    const propsInterface = this.generatePropsInterface(component)
    
    // Generate styles
    const stylesCode = this.generateStyles(styles, responsiveStyles)
    
    // Generate JSX
    const jsxCode = this.generateJSX(component, depth)

    if (this.options.format === 'react') {
      return this.generateReactComponent(componentName, propsInterface, stylesCode, jsxCode, depth)
    } else if (this.options.format === 'html') {
      return this.generateHTML(component, depth)
    }

    return ''
  }

  private sanitizeComponentName(name: string): string {
    return name
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join('')
  }

  private generatePropsInterface(component: ComponentNode): string {
    if (!this.options.useTypeScript) return ''

    const props = Object.keys(component.props).filter(key => key !== 'children')
    if (props.length === 0) return ''

    const interfaceProps = props.map(prop => {
      const value = component.props[prop]
      const type = typeof value === 'string' ? 'string' : 
                   typeof value === 'number' ? 'number' : 
                   typeof value === 'boolean' ? 'boolean' : 'any'
      return `  ${prop}: ${type}`
    }).join('\n')

    return `interface ${this.sanitizeComponentName(component.metadata.name)}Props {\n${interfaceProps}\n}`
  }

  private generateStyles(styles: Record<string, any>, responsiveStyles: Record<string, Record<string, any>>): string {
    if (!this.options.includeStyles) return ''

    if (this.options.useTailwind) {
      return this.generateTailwindClasses(styles, responsiveStyles)
    } else {
      return this.generateCSSStyles(styles, responsiveStyles)
    }
  }

  private generateTailwindClasses(styles: Record<string, any>, responsiveStyles: Record<string, Record<string, any>>): string {
    const classes: string[] = []
    
    // Convert styles to Tailwind classes
    Object.entries(styles).forEach(([property, value]) => {
      const tailwindClass = this.convertToTailwindClass(property, value)
      if (tailwindClass) classes.push(tailwindClass)
    })

    // Add responsive classes
    Object.entries(responsiveStyles).forEach(([breakpoint, breakpointStyles]) => {
      Object.entries(breakpointStyles).forEach(([property, value]) => {
        const tailwindClass = this.convertToTailwindClass(property, value, breakpoint)
        if (tailwindClass) classes.push(tailwindClass)
      })
    })

    return classes.join(' ')
  }

  private convertToTailwindClass(property: string, value: any, breakpoint?: string): string {
    const prefix = breakpoint ? `${breakpoint}:` : ''
    
    switch (property) {
      case 'padding':
        if (typeof value === 'string' && value.includes('px')) {
          const px = parseInt(value.replace('px', ''))
          return `${prefix}p-${Math.round(px / 4)}`
        }
        break
      case 'margin':
        if (typeof value === 'string' && value.includes('px')) {
          const px = parseInt(value.replace('px', ''))
          return `${prefix}m-${Math.round(px / 4)}`
        }
        break
      case 'backgroundColor':
        if (value === '#ffffff') return `${prefix}bg-white`
        if (value === '#000000') return `${prefix}bg-black`
        return `${prefix}bg-[${value}]`
      case 'color':
        if (value === '#000000') return `${prefix}text-black`
        if (value === '#ffffff') return `${prefix}text-white`
        return `${prefix}text-[${value}]`
      case 'fontSize':
        if (typeof value === 'string' && value.includes('px')) {
          const px = parseInt(value.replace('px', ''))
          if (px <= 12) return `${prefix}text-xs`
          if (px <= 14) return `${prefix}text-sm`
          if (px <= 16) return `${prefix}text-base`
          if (px <= 18) return `${prefix}text-lg`
          if (px <= 20) return `${prefix}text-xl`
          if (px <= 24) return `${prefix}text-2xl`
          if (px <= 30) return `${prefix}text-3xl`
          if (px <= 36) return `${prefix}text-4xl`
          if (px <= 48) return `${prefix}text-5xl`
          if (px <= 60) return `${prefix}text-6xl`
          return `${prefix}text-[${value}]`
        }
        break
      case 'fontWeight':
        if (value === 'bold') return `${prefix}font-bold`
        if (value === 'normal') return `${prefix}font-normal`
        if (typeof value === 'number') return `${prefix}font-${value}`
        break
      case 'textAlign':
        return `${prefix}text-${value}`
      case 'display':
        if (value === 'flex') return `${prefix}flex`
        if (value === 'grid') return `${prefix}grid`
        if (value === 'block') return `${prefix}block`
        if (value === 'inline') return `${prefix}inline`
        if (value === 'none') return `${prefix}hidden`
        break
      case 'borderRadius':
        if (typeof value === 'string' && value.includes('px')) {
          const px = parseInt(value.replace('px', ''))
          if (px <= 2) return `${prefix}rounded-sm`
          if (px <= 4) return `${prefix}rounded`
          if (px <= 6) return `${prefix}rounded-md`
          if (px <= 8) return `${prefix}rounded-lg`
          if (px <= 12) return `${prefix}rounded-xl`
          if (px <= 16) return `${prefix}rounded-2xl`
          return `${prefix}rounded-[${value}]`
        }
        break
    }
    
    return ''
  }

  private generateCSSStyles(styles: Record<string, any>, responsiveStyles: Record<string, Record<string, any>>): string {
    const cssRules: string[] = []
    
    // Base styles
    const baseStyles = Object.entries(styles)
      .map(([property, value]) => `  ${property}: ${value};`)
      .join('\n')
    
    if (baseStyles) {
      cssRules.push(`.component {\n${baseStyles}\n}`)
    }

    // Responsive styles
    Object.entries(responsiveStyles).forEach(([breakpoint, breakpointStyles]) => {
      const mediaQuery = this.getMediaQuery(breakpoint)
      const breakpointCSS = Object.entries(breakpointStyles)
        .map(([property, value]) => `    ${property}: ${value};`)
        .join('\n')
      
      if (breakpointCSS) {
        cssRules.push(`@media ${mediaQuery} {\n  .component {\n${breakpointCSS}\n  }\n}`)
      }
    })

    return cssRules.join('\n\n')
  }

  private getMediaQuery(breakpoint: string): string {
    const breakpoints = {
      mobile: '(max-width: 767px)',
      tablet: '(min-width: 768px) and (max-width: 1023px)',
      desktop: '(min-width: 1024px)'
    }
    return breakpoints[breakpoint as keyof typeof breakpoints] || ''
  }

  private generateJSX(component: ComponentNode, depth: number): string {
    const { type, props, children } = component
    const Tag = type as keyof React.JSX.IntrinsicElements

    // Handle self-closing tags
    if (['img', 'input', 'br', 'hr'].includes(type)) {
      const propsString = Object.entries(props)
        .map(([key, value]) => `${key}="${String(value)}"`)
        .join(' ')
      return `<${Tag} ${propsString} />`
    }

    // Handle text content
    if (['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span', 'button'].includes(type)) {
      const textContent = String(props.text || props.children || '')
      return `<${Tag}>${textContent}</${Tag}>`
    }

    // Handle container elements
    const childrenJSX = children.map(child => this.generateJSX(child, depth + 1)).join('\n')
    const indent = '  '.repeat(depth)
    return `<${Tag}>\n${childrenJSX}\n${indent}</${Tag}>`
  }

  private generateReactComponent(componentName: string, propsInterface: string, stylesCode: string, jsxCode: string, depth: number): string {
    const indent = '  '.repeat(depth)
    
    let imports = "import React from 'react'"
    if (this.options.useTailwind) {
      imports += "\nimport './styles.css'"
    }

    let component = `${imports}\n\n`
    
    if (propsInterface) {
      component += `${propsInterface}\n\n`
    }

    component += `export function ${componentName}() {\n`
    component += `${indent}  return (\n`
    component += `${indent}    ${jsxCode}\n`
    component += `${indent}  )\n`
    component += `}\n`

    if (this.options.includeStyles && !this.options.useTailwind) {
      component += `\nconst styles = \`\n${stylesCode}\n\`\n`
    }

    return component
  }

  private generateHTML(component: ComponentNode, depth: number): string {
    return this.generateJSX(component, depth)
  }

  generateProject(): { files: Record<string, string> } {
    const files: Record<string, string> = {}

    // Generate package.json
    files['package.json'] = this.generatePackageJson()

    // Generate main component files
    this.project.pages.forEach(page => {
      const pageComponent = this.generateComponent(page.rootComponent)
      files[`src/components/${this.sanitizeComponentName(page.name)}.tsx`] = pageComponent
    })

    // Generate index file
    files['src/index.tsx'] = this.generateIndexFile()

    // Generate styles
    if (this.options.includeStyles) {
      if (this.options.useTailwind) {
        files['tailwind.config.js'] = this.generateTailwindConfig()
        files['src/styles.css'] = this.generateTailwindCSS()
      } else {
        files['src/styles.css'] = this.generateGlobalCSS()
      }
    }

    // Generate README
    files['README.md'] = this.generateReadme()

    return { files }
  }

  private generatePackageJson(): string {
    const dependencies: Record<string, string> = {
      'react': '^18.2.0',
      'react-dom': '^18.2.0'
    }

    if (this.options.useTailwind) {
      dependencies['tailwindcss'] = '^3.3.0'
      dependencies['autoprefixer'] = '^10.4.14'
      dependencies['postcss'] = '^8.4.24'
    }

    if (this.options.includeAnimations) {
      dependencies['gsap'] = '^3.12.2'
    }

    if (this.options.useTypeScript) {
      dependencies['@types/react'] = '^18.2.15'
      dependencies['@types/react-dom'] = '^18.2.7'
      dependencies['typescript'] = '^5.0.2'
    }

    return JSON.stringify({
      name: this.project.name.toLowerCase().replace(/\s+/g, '-'),
      version: '1.0.0',
      description: this.project.description || 'Generated website',
      main: 'src/index.tsx',
      scripts: {
        dev: 'vite',
        build: 'vite build',
        preview: 'vite preview'
      },
      dependencies,
      devDependencies: {
        '@vitejs/plugin-react': '^4.0.3',
        'vite': '^4.4.5'
      }
    }, null, 2)
  }

  private generateIndexFile(): string {
    const mainPage = this.project.pages[0]
    const componentName = this.sanitizeComponentName(mainPage.name)
    
    return `import React from 'react'
import { createRoot } from 'react-dom/client'
import ${componentName} from './components/${componentName}'

const root = createRoot(document.getElementById('root')!)
root.render(<${componentName} />)
`
  }

  private generateTailwindConfig(): string {
    return `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '${this.project.theme}',
      },
    },
  },
  plugins: [],
}
`
  }

  private generateTailwindCSS(): string {
    return `@tailwind base;
@tailwind components;
@tailwind utilities;
`
  }

  private generateGlobalCSS(): string {
    return `/* Global styles */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
`
  }

  private generateReadme(): string {
    return `# ${this.project.name}

${this.project.description || 'A website built with the UI Builder'}

## Getting Started

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

3. Build for production:
\`\`\`bash
npm run build
\`\`\`

## Project Structure

- \`src/components/\` - React components
- \`src/styles.css\` - Global styles
${this.options.useTailwind ? '- \`tailwind.config.js\` - Tailwind CSS configuration' : ''}

## Technologies Used

- React ${this.options.useTypeScript ? '+ TypeScript' : ''}
${this.options.useTailwind ? '- Tailwind CSS' : ''}
${this.options.includeAnimations ? '- GSAP (animations)' : ''}
- Vite (build tool)
`
  }
}
