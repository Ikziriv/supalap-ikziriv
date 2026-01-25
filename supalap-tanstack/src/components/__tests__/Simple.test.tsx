import { render, screen } from '@testing-library/react'
import { test, expect } from 'vitest'
import React from 'react'

test('simple render', () => {
    render(<div>Hello World</div>)
    expect(screen.getByText('Hello World')).toBeInTheDocument()
})
