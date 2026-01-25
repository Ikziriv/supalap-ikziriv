import { render, screen } from '@testing-library/react'
import { test, expect, vi } from 'vitest'
import React from 'react'
import { HeroSectionDebug } from '../HeroSectionDebug'



test('debug render', () => {
    render(<HeroSectionDebug />)
    expect(screen.getByText(/./)).toBeInTheDocument()
})
