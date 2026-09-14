import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { setSfxSettings } from '@/lib/sfx'
import { SfxToggle } from './SfxToggle'

afterEach(cleanup)

describe('SfxToggle', () => {
  beforeEach(() => {
    localStorage.clear()
    // localStorage.clear() alone doesn't reset sfx.ts's in-memory settings cache -
    // it's module-level, not React state, so it survives across tests in this file.
    setSfxSettings({ volume: 0.5, correctEnabled: true, wrongEnabled: true, typingEnabled: true })
  })

  it('opens a popover with a volume control and a toggle per sound when clicked', () => {
    render(<SfxToggle />)
    fireEvent.click(screen.getByRole('button', { name: 'Sound effect settings' }))

    expect(screen.getByLabelText('Volume')).toBeInTheDocument()
    expect(screen.getByRole('switch', { name: 'Correct answer sound' })).toBeInTheDocument()
    expect(screen.getByRole('switch', { name: 'Wrong answer sound' })).toBeInTheDocument()
    expect(screen.getByRole('switch', { name: 'Typing sound' })).toBeInTheDocument()
  })

  it('turning the volume down to 0 relabels the trigger button as muted', () => {
    render(<SfxToggle />)
    fireEvent.click(screen.getByRole('button', { name: 'Sound effect settings' }))

    fireEvent.change(screen.getByLabelText('Volume'), { target: { value: '0' } })
    expect(screen.getByRole('button', { name: 'Sound effects are muted' })).toBeInTheDocument()
  })

  it('toggling a sound off persists the change to localStorage', () => {
    render(<SfxToggle />)
    fireEvent.click(screen.getByRole('button', { name: 'Sound effect settings' }))

    fireEvent.click(screen.getByRole('switch', { name: 'Typing sound' }))
    expect(JSON.parse(localStorage.getItem('sfxSettings')!).typingEnabled).toBe(false)
  })
})
