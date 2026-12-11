import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('portfolio page', () => {
  it('renders the portfolio sections and contact action', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Thoughtful digital things')
    expect(screen.getByRole('heading', { name: 'Selected work' })).toBeTruthy()
    expect(screen.getAllByText('Placeholder')).toHaveLength(2)
    expect(screen.getByRole('link', { name: 'Say hello' }).getAttribute('href')).toBe('mailto:your.email@example.com')
  })
})
