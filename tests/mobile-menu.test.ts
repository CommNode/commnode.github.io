/** @vitest-environment jsdom */
import { describe, it, expect, beforeEach, afterEach } from 'vitest'

describe('Mobile Menu', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <button id="mobileMenuBtn" class="md:hidden p-2" aria-label="Apri menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
      <div id="mobileMenu" class="hidden md:hidden border-t border-border pt-6 flex flex-col items-center gap-4">
        <a href="#features" class="text-lg font-medium transition-colors hover:text-accent">Features</a>
        <a href="#architecture" class="text-lg font-medium transition-colors hover:text-accent">Architecture</a>
        <a href="#quickstart" class="text-lg font-medium transition-colors hover:text-accent">Quick Start</a>
        <a href="https://github.com/CommNode" target="_blank" class="text-lg font-medium text-accent hover:text-white">GitHub</a>
      </div>
      <div id="mobileOverlay" class="fixed inset-0 bg-black/40 hidden z-40"></div>
    `
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('should have mobile menu button', () => {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn')
    expect(mobileMenuBtn).toBeTruthy()
    expect(mobileMenuBtn?.getAttribute('aria-label')).toBe('Apri menu')
  })

  it('should have mobile menu hidden by default', () => {
    const mobileMenu = document.getElementById('mobileMenu')
    expect(mobileMenu).toBeTruthy()
    expect(mobileMenu?.classList.contains('hidden')).toBe(true)
  })

  it('should have mobile overlay hidden by default', () => {
    const mobileOverlay = document.getElementById('mobileOverlay')
    expect(mobileOverlay).toBeTruthy()
    expect(mobileOverlay?.classList.contains('hidden')).toBe(true)
  })

  it('should have correct number of menu links', () => {
    const mobileMenu = document.getElementById('mobileMenu')
    const links = mobileMenu?.querySelectorAll('a')
    expect(links).toBeTruthy()
    expect(links?.length).toBe(4)
  })

  it('should have menu links with correct text', () => {
    const mobileMenu = document.getElementById('mobileMenu')
    const links = mobileMenu?.querySelectorAll('a')
    expect(links).toBeTruthy()
    
    const linkTexts = Array.from(links!).map(link => link.textContent?.trim())
    expect(linkTexts).toContain('Features')
    expect(linkTexts).toContain('Architecture')
    expect(linkTexts).toContain('Quick Start')
    expect(linkTexts).toContain('GitHub')
  })
})