import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Navbar } from './Navbar'

let pathname = '/'
vi.mock('next/navigation', () => ({ usePathname: () => pathname }))

afterEach(cleanup)

function tabs() {
  return within(screen.getByRole('navigation', { name: 'Main' })).getAllByRole('link')
}

describe('Navbar (issues #71, #94, #97)', () => {
  it('shows four index tabs to Practice, Resources, Dictionary and Progress, and the site name links Home', () => {
    render(<Navbar />)
    expect(tabs().map((a) => [a.textContent, a.getAttribute('href')])).toEqual([
      ['Practice', '/practice'],
      ['Resources', '/resources'],
      ['Dictionary', '/dictionary'],
      ['Progress', '/progress'],
    ])
    expect(screen.getByRole('link', { name: 'JP-Verb-Quiz' })).toHaveAttribute('href', '/')
    expect(screen.queryByRole('button', { name: 'Open menu' })).not.toBeInTheDocument()
  })

  it.each(['/resources', '/forms', '/forms/te-form', '/grammar', '/grammar/te-mo-ii', '/particles', '/particles/ni'])('marks Resources as the current tab on %s', (path) => {
    pathname = path
    render(<Navbar />)
    expect(tabs().filter((a) => a.getAttribute('aria-current') === 'page').map((a) => a.textContent)).toEqual(['Resources'])
  })

  it('marks Dictionary as the current tab on a word page', () => {
    pathname = '/dictionary/食べる'
    render(<Navbar />)
    expect(screen.getByRole('link', { name: 'Dictionary' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Resources' })).not.toHaveAttribute('aria-current')
  })
})
