import { gsap } from 'gsap'

// Try to import ScrollTrigger, but handle if it's not available
let ScrollTrigger: any = null
try {
  ScrollTrigger = require('gsap/ScrollTrigger').ScrollTrigger
  gsap.registerPlugin(ScrollTrigger)
} catch (error) {
  console.warn('ScrollTrigger not available:', error)
}

export interface MotionPreset {
  id: string
  name: string
  description: string
  category: 'entrance' | 'exit' | 'hover' | 'scroll' | 'interaction'
  duration: number
  ease: string
    timeline: (element: gsap.TweenTarget, options?: any) => gsap.core.Timeline
}

export const motionPresets: MotionPreset[] = [
  // Entrance animations
  {
    id: 'fade-in',
    name: 'Fade In',
    description: 'Element fades in from transparent to opaque',
    category: 'entrance',
    duration: 0.6,
    ease: 'power2.out',
    timeline: (element, options = {}) => {
      return gsap.timeline().fromTo(element, 
        { opacity: 0 },
        { 
          opacity: 1,
          duration: options.duration || 0.6,
          ease: options.ease || 'power2.out',
          ...options
        }
      )
    }
  },
  {
    id: 'slide-up',
    name: 'Slide Up',
    description: 'Element slides up from below with fade',
    category: 'entrance',
    duration: 0.8,
    ease: 'power3.out',
    timeline: (element, options = {}) => {
      return gsap.timeline().fromTo(element,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: options.duration || 0.8,
          ease: options.ease || 'power3.out',
          ...options
        }
      )
    }
  },
  {
    id: 'slide-down',
    name: 'Slide Down',
    description: 'Element slides down from above with fade',
    category: 'entrance',
    duration: 0.8,
    ease: 'power3.out',
    timeline: (element, options = {}) => {
      return gsap.timeline().fromTo(element,
        { opacity: 0, y: -30 },
        {
          opacity: 1,
          y: 0,
          duration: options.duration || 0.8,
          ease: options.ease || 'power3.out',
          ...options
        }
      )
    }
  },
  {
    id: 'slide-left',
    name: 'Slide Left',
    description: 'Element slides in from the right',
    category: 'entrance',
    duration: 0.8,
    ease: 'power3.out',
    timeline: (element, options = {}) => {
      return gsap.timeline().fromTo(element,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: options.duration || 0.8,
          ease: options.ease || 'power3.out',
          ...options
        }
      )
    }
  },
  {
    id: 'slide-right',
    name: 'Slide Right',
    description: 'Element slides in from the left',
    category: 'entrance',
    duration: 0.8,
    ease: 'power3.out',
    timeline: (element, options = {}) => {
      return gsap.timeline().fromTo(element,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: options.duration || 0.8,
          ease: options.ease || 'power3.out',
          ...options
        }
      )
    }
  },
  {
    id: 'scale-in',
    name: 'Scale In',
    description: 'Element scales up from small to normal size',
    category: 'entrance',
    duration: 0.6,
    ease: 'back.out(1.7)',
    timeline: (element, options = {}) => {
      return gsap.timeline().fromTo(element,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: options.duration || 0.6,
          ease: options.ease || 'back.out(1.7)',
          ...options
        }
      )
    }
  },
  {
    id: 'bounce-in',
    name: 'Bounce In',
    description: 'Element bounces in with elastic effect',
    category: 'entrance',
    duration: 1.0,
    ease: 'elastic.out(1, 0.3)',
    timeline: (element, options = {}) => {
      return gsap.timeline().fromTo(element,
        { opacity: 0, scale: 0.3 },
        {
          opacity: 1,
          scale: 1,
          duration: options.duration || 1.0,
          ease: options.ease || 'elastic.out(1, 0.3)',
          ...options
        }
      )
    }
  },

  // Hover animations
  {
    id: 'hover-lift',
    name: 'Hover Lift',
    description: 'Element lifts up slightly on hover',
    category: 'hover',
    duration: 0.3,
    ease: 'power2.out',
    timeline: (element, options = {}) => {
      return gsap.timeline().to(element, {
        y: -4,
        boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
        duration: options.duration || 0.3,
        ease: options.ease || 'power2.out',
        ...options
      })
    }
  },
  {
    id: 'hover-scale',
    name: 'Hover Scale',
    description: 'Element scales up slightly on hover',
    category: 'hover',
    duration: 0.3,
    ease: 'power2.out',
    timeline: (element, options = {}) => {
      return gsap.timeline().to(element, {
        scale: 1.05,
        duration: options.duration || 0.3,
        ease: options.ease || 'power2.out',
        ...options
      })
    }
  },
  {
    id: 'hover-glow',
    name: 'Hover Glow',
    description: 'Element gets a subtle glow effect on hover',
    category: 'hover',
    duration: 0.3,
    ease: 'power2.out',
    timeline: (element, options = {}) => {
      return gsap.timeline().to(element, {
        boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
        duration: options.duration || 0.3,
        ease: options.ease || 'power2.out',
        ...options
      })
    }
  },

  // Scroll animations
  {
    id: 'parallax',
    name: 'Parallax',
    description: 'Element moves at different speed than scroll',
    category: 'scroll',
    duration: 0,
    ease: 'none',
    timeline: (element, options = {}) => {
      if (!ScrollTrigger) {
        // Fallback to simple animation if ScrollTrigger not available
        return gsap.timeline().to(element, {
          y: -20,
          duration: 1,
          ease: 'power2.out',
          ...options
        })
      }
      return gsap.timeline().to(element, {
        yPercent: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          ...options.scrollTrigger
        }
      })
    }
  },
  {
    id: 'reveal-up',
    name: 'Reveal Up',
    description: 'Element reveals from bottom as it enters viewport',
    category: 'scroll',
    duration: 0.8,
    ease: 'power3.out',
    timeline: (element, options = {}) => {
      if (!ScrollTrigger) {
        // Fallback to simple animation if ScrollTrigger not available
        return gsap.timeline().fromTo(element,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: options.duration || 0.8,
            ease: options.ease || 'power3.out',
            ...options
          }
        )
      }
      return gsap.timeline().fromTo(element,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: options.duration || 0.8,
          ease: options.ease || 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
            ...options.scrollTrigger
          }
        }
      )
    }
  },
  {
    id: 'reveal-left',
    name: 'Reveal Left',
    description: 'Element reveals from right as it enters viewport',
    category: 'scroll',
    duration: 0.8,
    ease: 'power3.out',
    timeline: (element, options = {}) => {
      if (!ScrollTrigger) {
        // Fallback to simple animation if ScrollTrigger not available
        return gsap.timeline().fromTo(element,
          { opacity: 0, x: 50 },
          {
            opacity: 1,
            x: 0,
            duration: options.duration || 0.8,
            ease: options.ease || 'power3.out',
            ...options
          }
        )
      }
      return gsap.timeline().fromTo(element,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: options.duration || 0.8,
          ease: options.ease || 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
            ...options.scrollTrigger
          }
        }
      )
    }
  },

  // Interaction animations
  {
    id: 'pulse',
    name: 'Pulse',
    description: 'Element pulses with scale animation',
    category: 'interaction',
    duration: 1.0,
    ease: 'power2.inOut',
    timeline: (element, options = {}) => {
      return gsap.timeline().to(element, {
        scale: 1.1,
        duration: 0.5,
        ease: 'power2.out',
        yoyo: true,
        repeat: 1,
        ...options
      })
    }
  },
  {
    id: 'shake',
    name: 'Shake',
    description: 'Element shakes horizontally',
    category: 'interaction',
    duration: 0.5,
    ease: 'power2.out',
    timeline: (element) => {
      return gsap.timeline()
        .to(element, { x: -10, duration: 0.1 })
        .to(element, { x: 10, duration: 0.1 })
        .to(element, { x: -10, duration: 0.1 })
        .to(element, { x: 10, duration: 0.1 })
        .to(element, { x: 0, duration: 0.1 })
    }
  },
  {
    id: 'wiggle',
    name: 'Wiggle',
    description: 'Element wiggles with rotation',
    category: 'interaction',
    duration: 0.6,
    ease: 'power2.out',
    timeline: (element) => {
      return gsap.timeline()
        .to(element, { rotation: -5, duration: 0.1 })
        .to(element, { rotation: 5, duration: 0.1 })
        .to(element, { rotation: -5, duration: 0.1 })
        .to(element, { rotation: 5, duration: 0.1 })
        .to(element, { rotation: 0, duration: 0.2 })
    }
  }
]

export function getMotionPreset(id: string): MotionPreset | undefined {
  return motionPresets.find(preset => preset.id === id)
}

export function getMotionPresetsByCategory(category: string): MotionPreset[] {
  return motionPresets.filter(preset => preset.category === category)
}

export function createCustomPreset(
  id: string,
  name: string,
  description: string,
  category: string,
    timeline: (element: gsap.TweenTarget, options?: any) => gsap.core.Timeline
): MotionPreset {
  return {
    id,
    name,
    description,
    category: category as any,
    duration: 0.6,
    ease: 'power2.out',
    timeline
  }
}

// Motion manager for handling animations
export class MotionManager {
  private static instance: MotionManager
  private animations: Map<string, gsap.core.Timeline> = new Map()
  private isReducedMotion: boolean = false

  static getInstance(): MotionManager {
    if (!MotionManager.instance) {
      MotionManager.instance = new MotionManager()
    }
    return MotionManager.instance
  }

  constructor() {
    // Check for reduced motion preference
    this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    // Listen for changes in motion preference
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
      this.isReducedMotion = e.matches
    })
  }

  play(element: gsap.TweenTarget, presetId: string, options: any = {}): gsap.core.Timeline | null {
    if (this.isReducedMotion && !options.force) {
      return null
    }

    const preset = getMotionPreset(presetId)
    if (!preset) {
      console.warn(`Motion preset "${presetId}" not found`)
      return null
    }

    // Kill any existing animation for this element
    this.kill(element)

    // Create and play the animation
    const timeline = preset.timeline(element, options)
    this.animations.set(presetId, timeline)

    return timeline
  }

  kill(element: gsap.TweenTarget): void {
    gsap.killTweensOf(element)
  }

  killAll(): void {
    gsap.killTweensOf('*')
    this.animations.clear()
  }

  setReducedMotion(reduced: boolean): void {
    this.isReducedMotion = reduced
    if (reduced) {
      this.killAll()
    }
  }

  isReducedMotionEnabled(): boolean {
    return this.isReducedMotion
  }
}

export const motionManager = MotionManager.getInstance()
