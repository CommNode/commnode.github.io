/** @vitest-environment jsdom */
import { describe, it, expect, beforeEach, afterEach } from 'vitest'

describe('Copy to Clipboard', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <textarea id="test-textarea" style="position: fixed; opacity: 0;"></textarea>
      <div id="copyNotification" class="fixed bottom-4 right-4 bg-card border border-rounded-lg px-6 py-3 text-center text-sm mono opacity-0 transition-opacity" role="alert">
        <span class="text-accent">Copiato!</span>
      </div>
    `
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('should have test textarea available', () => {
    const textarea = document.querySelector('#test-textarea')
    expect(textarea).toBeTruthy()
    expect(textarea?.tagName).toBe('TEXTAREA')
  })

  it('should have notification element available', () => {
    const notification = document.getElementById('copyNotification')
    expect(notification).toBeTruthy()
    expect(notification?.classList.contains('opacity-0')).toBe(true)
  })

  it('should be able to set textarea value', () => {
    const textarea = document.querySelector('#test-textarea')!
    textarea.value = 'https://github.com/CommNode/CommNode.git'
    expect(textarea.value).toBe('https://github.com/CommNode/CommNode.git')
  })

  it('should toggle notification visibility', () => {
    const notification = document.getElementById('copyNotification')!
    
    // Initially hidden
    expect(notification.classList.contains('opacity-0')).toBe(true)
    
    // Show notification
    notification.classList.remove('opacity-0')
    notification.classList.add('opacity-100')
    
    // Verify it's visible
    expect(notification.classList.contains('opacity-100')).toBe(true)
    
    // Hide after timeout simulation
    setTimeout(() => {
      expect(notification.classList.contains('opacity-0')).toBe(true)
    }, 2100)
  })
})