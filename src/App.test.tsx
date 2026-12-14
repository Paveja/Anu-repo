import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Apple landing page', () => {
  it('updates the product finish when a finish option is selected', () => {
    render(<App />)

    const naturalFinish = screen.getByRole('button', { name: 'Natural titanium' })
    const blackFinish = screen.getByRole('button', { name: 'Black titanium' })
    expect(naturalFinish.getAttribute('aria-pressed')).toBe('true')
    expect(blackFinish.getAttribute('aria-pressed')).toBe('false')

    fireEvent.click(blackFinish)

    expect(blackFinish.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByText('Black titanium')).toBeTruthy()
    const device = screen.getByRole('img', {
      name: 'iPhone Pro, front and back in Black titanium',
    })
    expect(device.classList.contains('device--black')).toBe(true)
    expect(device.querySelector('.device-screen .camera-cluster')).toBeNull()
    expect(device.querySelector('.device-back .camera-cluster')).toBeTruthy()
    expect(device.querySelectorAll('.screen-mountains')).toHaveLength(2)
  })
})
