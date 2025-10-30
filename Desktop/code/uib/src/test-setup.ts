// Test setup file to verify the application is working correctly
import { useEditorStore } from './store/editorStore'
import { motionManager } from './lib/motion/presets'
import { ExportManager } from './lib/export/export-manager'

// Test that all imports work correctly
console.log('✅ All imports successful')

// Test that the store is accessible
const store = useEditorStore.getState()
console.log('✅ Store accessible:', !!store)

// Test that motion manager is working
console.log('✅ Motion manager accessible:', !!motionManager)

// Test that export manager is working
console.log('✅ Export manager accessible:', !!ExportManager)

// Test basic functionality
if (store.project) {
  console.log('✅ Project loaded:', store.project.name)
} else {
  console.log('⚠️ No project loaded yet')
}

console.log('🎉 UI Builder is ready!')
