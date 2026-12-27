const KEY = 'sabz-plants-cart'

// Reads the saved cart. Anything that is not a whole, positive quantity is ignored.
export function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? {}
    return Object.fromEntries(
      Object.entries(saved).filter(([, quantity]) => Number.isInteger(quantity) && quantity > 0),
    )
  } catch {
    return {}
  }
}

// Saves the cart, so it is still there after a reload.
export function saveCart(cart) {
  try {
    localStorage.setItem(KEY, JSON.stringify(cart))
  } catch {
    // Storage can be blocked; the shop then works without saving.
  }
}
