// Tests for everything the shop does beyond the lab sheet.
import { afterEach, beforeEach, expect, test } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../src/App'
import { loadCart } from '../src/cartStorage'

const names = () =>
  screen.getAllByRole('article').map((card) => within(card).getByRole('heading').textContent)
const card = (name) =>
  screen.getAllByRole('article').find((element) => within(element).queryByRole('heading', { name }))

beforeEach(() => localStorage.clear())
afterEach(cleanup)

test('search, category and sorting change the list and its count', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.selectOptions(screen.getByLabelText('Sort products'), 'low')
  expect(names()).toEqual(['Aloe Vera', 'Ceramic Pot', 'Money Plant', 'Cactus Set', 'Snake Plant'])
  await user.click(screen.getByRole('button', { name: 'Succulents' }))
  expect(names()).toEqual(['Aloe Vera', 'Cactus Set'])
  expect(screen.getByText('Showing 2 products')).toBeTruthy()
  await user.type(screen.getByLabelText('Search products'), 'zzz')
  expect(screen.getByText('Showing 0 products')).toBeTruthy()
  await user.click(screen.getByRole('button', { name: 'Show all products' }))
  expect(names()).toHaveLength(5)
})

test('nobody can add more than the stock', async () => {
  const user = userEvent.setup()
  render(<App />)
  const snake = within(card('Snake Plant'))
  for (let i = 0; i < 3; i++) await user.click(snake.getByRole('button', { name: 'Add to cart Snake Plant' }))
  expect(snake.getByRole('button', { name: 'All in your cart Snake Plant' })).toBeTruthy()
  await user.click(snake.getByRole('button', { name: 'All in your cart Snake Plant' }))
  expect(screen.getByText('Cart: 3 items')).toBeTruthy()
})

test('the drawer changes quantities and removes products', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(within(card('Money Plant')).getByRole('button', { name: 'Add to cart Money Plant' }))
  await user.click(screen.getByRole('button', { name: 'View cart' }))
  await user.click(screen.getByRole('button', { name: 'One Money Plant more' }))
  expect(screen.getByText('Cart: 2 items')).toBeTruthy()
  await user.click(screen.getByRole('button', { name: 'Remove Money Plant' }))
  expect(screen.getByText('Cart: 0 items')).toBeTruthy()
})

test('search also finds categories and descriptions', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByLabelText('Search products'), 'succulent')
  expect(names()).toEqual(['Aloe Vera', 'Cactus Set'])
})

test('a cleared cart can be brought back', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(within(card('Aloe Vera')).getByRole('button', { name: 'Add to cart Aloe Vera' }))
  await user.click(screen.getByRole('button', { name: 'Clear cart' }))
  expect(screen.getByText('Cart: 0 items')).toBeTruthy()
  await user.click(screen.getByRole('button', { name: 'Undo' }))
  expect(screen.getByText('Cart: 1 items')).toBeTruthy()
  expect(screen.queryByRole('button', { name: 'Undo' })).toBeNull()
  expect(document.activeElement.textContent).toBe('Clear cart')
})

test('placing the order shows a receipt and empties the cart', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(within(card('Money Plant')).getByRole('button', { name: 'Add to cart Money Plant' }))
  await user.click(screen.getByRole('button', { name: 'View cart' }))
  await user.click(screen.getByRole('button', { name: 'Place order' }))
  expect(screen.getByRole('heading', { name: 'Thank you!' })).toBeTruthy()
  expect(screen.getByText('1 × Money Plant')).toBeTruthy()
  expect(screen.getByText('Cart: 0 items')).toBeTruthy()
})

test('the plant finder suggests plants for the chosen light and adds them', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: /Sunny window/ }))
  const results = within(screen.getByRole('list', { name: 'Plants that suit this light' }))
  expect(results.getAllByRole('heading').map((h) => h.textContent)).toEqual(['Aloe Vera', 'Cactus Set'])
  await user.click(results.getByRole('button', { name: 'Add for Rs 950 Cactus Set' }))
  expect(screen.getByText('Total: Rs 950')).toBeTruthy()
})

test('the cart survives a reload, and broken saved data is ignored', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(within(card('Aloe Vera')).getByRole('button', { name: 'Add to cart Aloe Vera' }))
  cleanup()
  render(<App />)
  expect(screen.getByText('Cart: 1 items')).toBeTruthy()

  localStorage.setItem('sabz-plants-cart', '{"1":-2,"2":"many","3":2}')
  expect(loadCart()).toEqual({ 3: 2 })
  localStorage.setItem('sabz-plants-cart', 'not json')
  expect(loadCart()).toEqual({})
})
