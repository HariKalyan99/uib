import { useEditorStore } from '../../store/editorStore'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { 
  Square, 
  Type, 
  Image, 
  MousePointer, 
  Layout,
  Grid,
  Zap,
  X
} from 'lucide-react'

const componentCategories = [
  {
    id: 'layout',
    name: 'Layout',
    icon: Layout,
    components: [
      { type: 'div', name: 'Container', icon: Square, description: 'Basic container element' },
      { type: 'section', name: 'Section', icon: Square, description: 'Semantic section element' },
      { type: 'article', name: 'Article', icon: Square, description: 'Article content element' },
      { type: 'header', name: 'Header', icon: Square, description: 'Page header element' },
      { type: 'footer', name: 'Footer', icon: Square, description: 'Page footer element' },
      { type: 'nav', name: 'Navigation', icon: Square, description: 'Navigation element' },
      { type: 'aside', name: 'Sidebar', icon: Square, description: 'Sidebar element' },
    ]
  },
  {
    id: 'text',
    name: 'Text',
    icon: Type,
    components: [
      { type: 'h1', name: 'Heading 1', icon: Type, description: 'Main heading' },
      { type: 'h2', name: 'Heading 2', icon: Type, description: 'Section heading' },
      { type: 'h3', name: 'Heading 3', icon: Type, description: 'Subsection heading' },
      { type: 'h4', name: 'Heading 4', icon: Type, description: 'Minor heading' },
      { type: 'h5', name: 'Heading 5', icon: Type, description: 'Small heading' },
      { type: 'h6', name: 'Heading 6', icon: Type, description: 'Smallest heading' },
      { type: 'p', name: 'Paragraph', icon: Type, description: 'Text paragraph' },
      { type: 'span', name: 'Text Span', icon: Type, description: 'Inline text element' },
    ]
  },
  {
    id: 'interactive',
    name: 'Interactive',
    icon: MousePointer,
    components: [
      { type: 'button', name: 'Button', icon: MousePointer, description: 'Clickable button' },
      { type: 'input', name: 'Input', icon: MousePointer, description: 'Text input field' },
      { type: 'textarea', name: 'Textarea', icon: MousePointer, description: 'Multi-line text input' },
      { type: 'select', name: 'Select', icon: MousePointer, description: 'Dropdown selection' },
      { type: 'a', name: 'Link', icon: MousePointer, description: 'Hyperlink element' },
    ]
  },
  {
    id: 'media',
    name: 'Media',
    icon: Image,
    components: [
      { type: 'img', name: 'Image', icon: Image, description: 'Image element' },
      { type: 'video', name: 'Video', icon: Image, description: 'Video element' },
      { type: 'audio', name: 'Audio', icon: Image, description: 'Audio element' },
    ]
  },
  {
    id: 'forms',
    name: 'Forms',
    icon: Grid,
    components: [
      { type: 'form', name: 'Form', icon: Grid, description: 'Form container' },
      { type: 'label', name: 'Label', icon: Type, description: 'Form label' },
      { type: 'fieldset', name: 'Fieldset', icon: Square, description: 'Form fieldset' },
      { type: 'legend', name: 'Legend', icon: Type, description: 'Fieldset legend' },
    ]
  }
]

export default function ComponentLibrary() {
  const {
    addComponent,
    toggleComponentLibrary
  } = useEditorStore()

  const handleAddComponent = (componentType: string, componentName: string) => {
    const newComponent = {
      id: `component-${Date.now()}`,
      type: componentType,
      props: {
        text: componentName === 'Button' ? 'Button' : 
              componentName === 'Input' ? '' :
              componentName.includes('Heading') ? componentName :
              componentName === 'Paragraph' ? 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' :
              componentName === 'Text Span' ? 'Text' :
              '',
        placeholder: componentName === 'Input' ? 'Enter text...' : undefined,
        alt: componentName === 'Image' ? 'Image description' : undefined,
        src: componentName === 'Image' ? 'https://via.placeholder.com/300x200' : undefined,
      },
      children: [],
      styles: {
        padding: '16px',
        margin: '8px',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        backgroundColor: '#ffffff',
        minHeight: componentType === 'img' ? '200px' : '40px',
        display: 'block',
      },
      responsiveStyles: {
        mobile: {},
        tablet: {},
        desktop: {},
      },
      metadata: {
        name: componentName,
        category: componentType,
        description: `A ${componentName.toLowerCase()} component`,
      },
    }

    addComponent(newComponent)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Component Library</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleComponentLibrary}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Drag components to the canvas
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        {componentCategories.map((category) => (
          <Card key={category.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center">
                <category.icon className="mr-2 h-4 w-4" />
                {category.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {category.components.map((component) => (
                <div
                  key={component.type}
                  className="component-library-item"
                  onClick={() => handleAddComponent(component.type, component.name)}
                >
                  <div className="flex items-center space-x-3">
                    <component.icon className="h-4 w-4 text-muted-foreground" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{component.name}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {component.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}

        {/* Quick Actions */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center">
              <Zap className="mr-2 h-4 w-4" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start"
              onClick={() => {
                // Add a hero section
                const heroComponent = {
                  id: `hero-${Date.now()}`,
                  type: 'section',
                  props: {},
                  children: [
                    {
                      id: `hero-title-${Date.now()}`,
                      type: 'h1',
                      props: { text: 'Hero Title' },
                      children: [],
                      styles: {
                        fontSize: '3rem',
                        fontWeight: 'bold',
                        textAlign: 'center',
                        marginBottom: '1rem',
                      },
                      responsiveStyles: { mobile: {}, tablet: {}, desktop: {} },
                      metadata: { name: 'Hero Title', category: 'text' },
                    },
                    {
                      id: `hero-subtitle-${Date.now()}`,
                      type: 'p',
                      props: { text: 'This is a hero section with a title and subtitle.' },
                      children: [],
                      styles: {
                        fontSize: '1.25rem',
                        textAlign: 'center',
                        color: '#6b7280',
                        marginBottom: '2rem',
                      },
                      responsiveStyles: { mobile: {}, tablet: {}, desktop: {} },
                      metadata: { name: 'Hero Subtitle', category: 'text' },
                    },
                    {
                      id: `hero-button-${Date.now()}`,
                      type: 'button',
                      props: { text: 'Get Started' },
                      children: [],
                      styles: {
                        backgroundColor: '#3b82f6',
                        color: 'white',
                        padding: '12px 24px',
                        borderRadius: '8px',
                        border: 'none',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        display: 'block',
                        margin: '0 auto',
                      },
                      responsiveStyles: { mobile: {}, tablet: {}, desktop: {} },
                      metadata: { name: 'Hero Button', category: 'interactive' },
                    },
                  ],
                  styles: {
                    padding: '4rem 2rem',
                    textAlign: 'center',
                    backgroundColor: '#f8fafc',
                    borderRadius: '12px',
                    margin: '1rem',
                  },
                  responsiveStyles: { mobile: {}, tablet: {}, desktop: {} },
                  metadata: { name: 'Hero Section', category: 'layout' },
                }
                addComponent(heroComponent)
              }}
            >
              <Square className="mr-2 h-4 w-4" />
              Add Hero Section
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start"
              onClick={() => {
                // Add a card component
                const cardComponent = {
                  id: `card-${Date.now()}`,
                  type: 'div',
                  props: {},
                  children: [
                    {
                      id: `card-title-${Date.now()}`,
                      type: 'h3',
                      props: { text: 'Card Title' },
                      children: [],
                      styles: {
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        marginBottom: '0.5rem',
                      },
                      responsiveStyles: { mobile: {}, tablet: {}, desktop: {} },
                      metadata: { name: 'Card Title', category: 'text' },
                    },
                    {
                      id: `card-content-${Date.now()}`,
                      type: 'p',
                      props: { text: 'This is a card component with a title and content.' },
                      children: [],
                      styles: {
                        color: '#6b7280',
                        lineHeight: '1.6',
                      },
                      responsiveStyles: { mobile: {}, tablet: {}, desktop: {} },
                      metadata: { name: 'Card Content', category: 'text' },
                    },
                  ],
                  styles: {
                    padding: '1.5rem',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #e5e7eb',
                    margin: '1rem',
                  },
                  responsiveStyles: { mobile: {}, tablet: {}, desktop: {} },
                  metadata: { name: 'Card', category: 'layout' },
                }
                addComponent(cardComponent)
              }}
            >
              <Square className="mr-2 h-4 w-4" />
              Add Card
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
