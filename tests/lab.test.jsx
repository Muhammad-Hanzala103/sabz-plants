// One test for every requirement of the lab sheet.
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { readFileSync, readdirSync } from 'node:fs'
import App from '../src/App'
import ProductCard from '../src/components/ProductCard'
import products from '../src/data/products'

const read = (path) => readFileSync(`src/${path}`, 'utf8').replaceAll('\r\n', '\n')
const cards = () => screen.getAllByRole('article')
const card = (name) => cards().find((element) => within(element).queryByRole('heading', { name }))
const button = (name, label) => within(card(name)).getByRole('button', { name: `${label} ${name}` })
const cart = () => screen.getByRole('region', { name: 'Cart' })

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('Task 1: product card', () => {
  test('shows the name, image and price it gets as props', () => {
    render(<ProductCard name="Fern" price={850} image="fern.jpg" stock={9} />)
    expect(screen.getByRole('heading', { name: 'Fern' })).toBeTruthy()
    expect(screen.getByText('Rs 850')).toBeTruthy()
    expect(screen.getByRole('img').getAttribute('src')).toBe('fern.jpg')
  })

  test('has no product data inside it', () => {
    const code = read('components/ProductCard.jsx')
    for (const { name } of products) expect(code).not.toContain(name)
  })
})

describe('Task 2: product list', () => {
  test('has the five products of the sheet', () => {
    expect(products.map(({ name, price, stock }) => [name, price, stock])).toEqual([
      ['Money Plant', 850, 12],
      ['Snake Plant', 1200, 3],
      ['Aloe Vera', 600, 20],
      ['Ceramic Pot', 700, 0],
      ['Cactus Set', 950, 8],
    ])
    expect(products.every(({ image, description }) => image && description)).toBe(true)
  })

  test('shows one card for each, with unique keys, and counts them', () => {
    const error = vi.spyOn(console, 'error')
    render(<App />)
    expect(cards()).toHaveLength(5)
    expect(screen.getByText('Showing 5 products')).toBeTruthy()
    expect(error).not.toHaveBeenCalled()
    error.mockRestore()
  })

  test('a sixth product appears without any other change', () => {
    products.push({ id: 6, name: 'Test Fern', price: 500, stock: 5, description: 'x', image: 'x.jpg' })
    try {
      render(<App />)
      expect(cards()).toHaveLength(6)
      expect(screen.getByText('Showing 6 products')).toBeTruthy()
    } finally {
      products.pop()
    }
  })
})

describe('Task 3: cart and state', () => {
  test('count and total follow every click, and clear resets them', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(button('Aloe Vera', 'Add to cart'))
    expect(within(cart()).getByText('Cart: 1 items')).toBeTruthy()
    expect(within(cart()).getByText('Total: Rs 600')).toBeTruthy()
    await user.click(button('Cactus Set', 'Add to cart'))
    expect(within(cart()).getByText('Cart: 2 items')).toBeTruthy()
    expect(within(cart()).getByText('Total: Rs 1550')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Clear cart' }))
    expect(within(cart()).getByText('Cart: 0 items')).toBeTruthy()
    expect(within(cart()).getByText('Total: Rs 0')).toBeTruthy()
  })
})

describe('Task 4: components', () => {
  test('the four components exist, each with a comment above it', () => {
    for (const name of ['Header', 'ProductList', 'ProductCard', 'CartSummary']) {
      expect(read(`components/${name}.jsx`)).toMatch(new RegExp(`// ${name}: .+\\nfunction ${name}\\(`))
    }
  })

  test('only App holds the cart state', () => {
    expect(read('App.jsx')).toContain('const [cart, setCart] = useState(')
    for (const file of readdirSync('src/components')) {
      expect(read(`components/${file}`)).not.toContain('setCart')
    }
  })
})

describe('Task 5: showing and hiding', () => {
  test('stock 0 shows Out of Stock and no add button', () => {
    render(<App />)
    expect(within(card('Ceramic Pot')).getByText('Out of Stock')).toBeTruthy()
    expect(within(card('Ceramic Pot')).queryByRole('button', { name: /Add to cart/ })).toBeNull()
  })

  test.each([
    [1, 'Only 1 left'],
    [4, 'Only 4 left'],
    [5, null],
  ])('stock %i shows %s', (stock, message) => {
    render(<ProductCard name="Fern" price={1} stock={stock} inCart={0} />)
    expect(screen.queryByText(/^Only \d+ left$/)?.textContent ?? null).toBe(message)
  })

  test('details open and close on one card only', async () => {
    const user = userEvent.setup()
    render(<App />)
    const [money, snake] = products
    expect(screen.queryByText(snake.description)).toBeNull()
    await user.click(button('Snake Plant', 'Show details'))
    expect(screen.getByText(snake.description)).toBeTruthy()
    expect(screen.queryByText(money.description)).toBeNull()
    expect(screen.getAllByRole('button', { name: /Hide details/ })).toHaveLength(1)
    await user.click(button('Snake Plant', 'Hide details'))
    expect(screen.queryByText(snake.description)).toBeNull()
  })
})

describe('Task 6: look and exact wording', () => {
  test('navy and amber are set once and used for header and add button', () => {
    const css = read('index.css')
    expect(css.match(/--navy: #/g)).toHaveLength(1)
    expect(css.match(/--amber: #/g)).toHaveLength(1)
    expect(css).toMatch(/\.header \{[^}]*background: var\(--navy\)/)
    expect(css).toMatch(/\.button-amber \{[^}]*background: var\(--amber\)/)
    expect(css).toMatch(/max-width: 599\.98px\) \{\s*\.grid \{\s*grid-template-columns: 1fr;/)
  })

  test('header and empty cart use the exact words', () => {
    render(<App />)
    expect(screen.getByRole('banner').textContent).toBe('Sabz PlantsGreen your home')
    expect(within(cart()).getByText('Your cart is empty', { selector: '.cart-empty' })).toBeTruthy()
  })

  test('Money Plant twice and Snake Plant once is 3 items and Rs 2900', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(button('Money Plant', 'Add to cart'))
    await user.click(button('Money Plant', 'Add to cart'))
    await user.click(button('Snake Plant', 'Add to cart'))
    expect(within(cart()).getByText('Cart: 3 items')).toBeTruthy()
    expect(within(cart()).getByText('Total: Rs 2900')).toBeTruthy()
    expect(within(cart()).queryByText('Your cart is empty')).toBeNull()
  })
})
