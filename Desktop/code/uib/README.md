# UI Builder - World's Best Website Builder

A powerful, design-system driven website builder that lets non-developers design, preview, and export production-ready React websites with pixel-perfect control, high performance, excellent accessibility, and delightful micro-interactions.

## ✨ Features

### 🎨 Visual Design System
- **Design Tokens**: Comprehensive color palettes, typography scales, spacing systems
- **Theme Engine**: Real-time theming with 3 predefined themes (Classic, Modern, Minimal)
- **Responsive Design**: Mobile-first approach with breakpoint-specific editing
- **Component Library**: Pre-built components (Layout, Text, Interactive, Media, Forms)

### 🛠️ Editor Features
- **WYSIWYG Canvas**: Live preview with instant visual updates
- **Drag & Drop**: Intuitive component placement and reordering
- **Inline Editing**: Double-click to edit text directly on canvas
- **Bounding Boxes**: Visual resize handles and transform controls
- **Grid & Snapping**: Smart alignment and grid-based layout
- **Rulers & Guides**: Precision positioning tools

### 🎭 Motion & Interactions
- **GSAP Integration**: Hardware-accelerated animations
- **Motion Presets**: Pre-built entrance, hover, scroll, and interaction animations
- **Micro-interactions**: Subtle hover effects and transitions
- **Accessibility**: Respects `prefers-reduced-motion` settings

### 📱 Responsive Editing
- **Breakpoint Toggle**: Switch between mobile, tablet, and desktop views
- **Per-breakpoint Styling**: Different styles for different screen sizes
- **Live Preview**: See changes instantly across all breakpoints

### 🎯 Inspector Panel
- **Property Editor**: Visual controls for all component properties
- **Style Controls**: Layout, typography, colors, spacing, borders
- **Animation Settings**: Configure entrance, hover, and scroll animations
- **Component Metadata**: Name, description, lock/unlock, show/hide

### 📤 Export System
- **React Components**: Clean, modular React + TypeScript code
- **Tailwind CSS**: Utility-first styling with custom design tokens
- **Multiple Formats**: React, HTML, Vue, Svelte support
- **Production Ready**: Includes package.json, build scripts, and documentation

### 🔧 Developer Experience
- **TypeScript**: Full type safety throughout the application
- **Modern Stack**: Vite, React 18, TailwindCSS, shadcn/ui
- **State Management**: Zustand for efficient state handling
- **Code Generation**: Template-based code export with AST mapping

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd uib
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🏗️ Project Structure

```
src/
├── app/                    # Main application components
│   ├── App.tsx
│   └── routes/
├── components/             # Reusable UI components
│   ├── ui/                # shadcn/ui components
│   └── editor/            # Editor-specific components
│       ├── Dashboard.tsx
│       ├── Sidebar.tsx
│       ├── Topbar.tsx
│       ├── Canvas.tsx
│       ├── Inspector.tsx
│       ├── ComponentLibrary.tsx
│       └── ThemeEditor.tsx
├── lib/                   # Utility libraries
│   ├── motion/            # GSAP animation presets
│   ├── dnd/               # Drag and drop utilities
│   ├── export/            # Code generation system
│   ├── utils.ts           # General utilities
│   └── theme-provider.tsx # Theme management
├── store/                 # State management
│   └── editorStore.ts     # Zustand store
├── tokens/                # Design system tokens
│   └── design-tokens.json
└── styles/                # Global styles
    └── globals.css
```

## 🎨 Design System

### Color Tokens
- **Primary**: Main brand color with 11 shades (50-950)
- **Secondary**: Supporting colors for text and backgrounds
- **Accent**: Highlight color for CTAs and interactive elements
- **Neutral**: Grayscale palette for text and borders
- **Semantic**: Success, warning, error states

### Typography Scale
- **Font Sizes**: 9 sizes from xs (0.75rem) to 9xl (8rem)
- **Font Weights**: 9 weights from thin (100) to black (900)
- **Line Heights**: 6 options from none (1) to loose (2)

### Spacing System
- **8pt Grid**: Consistent spacing scale from 0 to 96 (24rem)
- **Responsive**: Breakpoint-specific spacing adjustments

## 🎭 Animation System

### Motion Presets
- **Entrance**: fade-in, slide-up, slide-down, scale-in, bounce-in
- **Hover**: hover-lift, hover-scale, hover-glow
- **Scroll**: parallax, reveal-up, reveal-left
- **Interaction**: pulse, shake, wiggle

### Performance
- **Hardware Acceleration**: GPU-optimized animations
- **Reduced Motion**: Respects user accessibility preferences
- **Debounced Updates**: Smooth performance during editing

## 📱 Responsive Design

### Breakpoints
- **Mobile**: 375px (default)
- **Tablet**: 768px
- **Desktop**: 1024px

### Features
- **Per-breakpoint Styling**: Different styles for each screen size
- **Live Preview**: Instant updates across all breakpoints
- **Responsive Components**: Components adapt to screen size

## 🔧 Customization

### Adding Custom Components
1. Define component in `ComponentLibrary.tsx`
2. Add renderer in `ComponentRenderer.tsx`
3. Update inspector properties in `Inspector.tsx`

### Custom Themes
1. Add theme to `design-tokens.json`
2. Update `ThemeProvider` to include new theme
3. Theme will appear in theme editor

### Custom Animations
1. Add preset to `motion/presets.ts`
2. Use `motionManager.play()` in components
3. Animation will be available in inspector

## 🧪 Testing

### Running Tests
```bash
npm run test
```

### Test Coverage
- Unit tests for core editor logic
- Component rendering tests
- State management tests
- Animation system tests

## 📚 API Reference

### Editor Store
```typescript
interface EditorState {
  // Project state
  project: Project | null
  selectedComponentId: string | null
  
  // UI state
  activeBreakpoint: 'mobile' | 'tablet' | 'desktop'
  zoom: number
  
  // Actions
  selectComponent: (id: string | null) => void
  addComponent: (component: ComponentNode) => void
  updateComponent: (id: string, updates: Partial<ComponentNode>) => void
  // ... more actions
}
```

### Component Node
```typescript
interface ComponentNode {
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
    category: string
    isLocked?: boolean
    isHidden?: boolean
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI library
- [TailwindCSS](https://tailwindcss.com/) - CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Component library
- [GSAP](https://greensock.com/gsap/) - Animation library
- [dnd-kit](https://dndkit.com/) - Drag and drop
- [Zustand](https://zustand-demo.pmnd.rs/) - State management

## 📞 Support

For support, email support@uibuilder.com or join our Discord community.

---

Built with ❤️ by the UI Builder team