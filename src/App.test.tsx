import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { AppRoutes } from './App'

afterEach(cleanup)

function CurrentPath() {
  const location = useLocation()

  return <output data-testid="current-path">{location.pathname}</output>
}

function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
      <CurrentPath />
    </MemoryRouter>,
  )
}

describe('Apple landing pages', () => {
  it('redirects the root path to the blogs page', async () => {
    renderRoute('/')

    expect(
      await screen.findByRole('heading', { name: /more curious world/ }),
    ).toBeTruthy()
    await waitFor(() => {
      expect(screen.getByTestId('current-path').textContent).toBe('/blogs')
    })
  })

  it('serves the blogs page directly at /blogs', () => {
    renderRoute('/blogs')

    expect(screen.getByRole('heading', { name: 'Latest stories' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'iPhone' }).getAttribute('href')).toBe(
      '/home',
    )
  })

  it('keeps the product page at /home and its finish selector interactive', () => {
    renderRoute('/home')

    expect(screen.getByRole('heading', { name: /make room.*wonder/i })).toBeTruthy()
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
