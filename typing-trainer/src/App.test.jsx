import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the typecraft brand text', () => {
    render(<App />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toBeInTheDocument()
    expect(heading.textContent).toMatch(/typecraft/i)
  })

  it('renders the Start Typing button initially', () => {
    render(<App />)
    expect(screen.getByText(/start typing/i)).toBeInTheDocument()
  })
})
