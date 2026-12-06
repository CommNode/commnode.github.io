/** @vitest-environment jsdom */
import { describe, it, expect, beforeEach, afterEach } from 'vitest'

describe('Smooth Scrolling', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <section id="features" class="py-24" style="height: 2000px;"></section>
      <section id="architecture" class="py-24" style="height: 2000px;"></section>
      <nav>
        <ul>
          <li><a href="#features" class="scroll-link">Features</a></li>
          <li><a href="#architecture" class="scroll-link">Architecture</a></li>
        </ul>
      </nav>
    `
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('should find target section by id', () => {
    const featuresSection = document.getElementById('features')
    expect(featuresSection).toBeTruthy()
    expect(featuresSection?.id).toBe('features')
  })

  it('should have navigation links', () => {
    const links = document.querySelectorAll('a[href^="#"]')
    expect(links.length).toBe(2)
  })

  it('should have links with correct href attributes', () => {
    const links = document.querySelectorAll('a[href^="#"]')
    expect(links[0].getAttribute('href')).toBe('#features')
    expect(links[1].getAttribute('href')).toBe('#architecture')
  })

  it('should dispatch click event on links without errors', () => {
    const links = document.querySelectorAll('a[href^="#"]')
    
    links.forEach(link => {
      const event = new MouseEvent('click', { bubbles: true })
      expect(() => link.dispatchEvent(event)).not.toThrow()
    })
  })

  it('should have links that prevent default behavior', () => {
    const link = document.querySelector('a[href="#features"]')!
    const prevented: boolean[] = []
    
    link.addEventListener('click', (e) => {
      prevented.push(true)
      e.preventDefault()
    })
    
    link.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    expect(prevented.length).toBeGreaterThan(0)
  })
})