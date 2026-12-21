<script setup>
import { ref, computed } from 'vue'
import '../assets/pages/cart.css'

const cart = ref(
  JSON.parse(localStorage.getItem('cart') || '[]')
)

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart.value))
}

function increaseQuantity(book) {
  book.quantity++
  saveCart()
}

function decreaseQuantity(book) {
  if (book.quantity > 1) {
    book.quantity--
    saveCart()
  }
}

function removeBook(id) {
  cart.value = cart.value.filter(book => book.id !== id)
  saveCart()
}

const totalItems = computed(() => {
  return cart.value.reduce((total, book) => {
    return total + book.quantity
  }, 0)
})

const totalPrice = computed(() => {
  return cart.value.reduce((total, book) => {
    return total + book.price * book.quantity
  }, 0)
})
</script>

<template>
  <main class="cart-page">

    <div class="cart-header">
      <h1>Shopping Cart</h1>
      <p>{{ totalItems }} items in your cart</p>
    </div>

    <div v-if="cart.length > 0" class="cart-container">

      <!-- Cart items -->

      <section class="cart-items">

        <div
          v-for="book in cart"
          :key="book.id"
          class="cart-item"
        >
          <img :src="book.image" :alt="book.title" />

          <div class="cart-book-info">
            <h2>{{ book.title }}</h2>
            <p>{{ book.author }}</p>
            <span>${{ book.price.toFixed(2) }}</span>

            <div class="quantity-container">
              <button
                @click="decreaseQuantity(book)"
                :disabled="book.quantity <= 1"
              >
                -
              </button>

              <span>{{ book.quantity }}</span>

              <button @click="increaseQuantity(book)">
                +
              </button>
            </div>
          </div>

          <div class="cart-item-action">
            <h3>
              ${{ (book.price * book.quantity).toFixed(2) }}
            </h3>

            <button
              class="remove-btn"
              @click="removeBook(book.id)"
            >
              Remove
            </button>
          </div>

        </div>

        <RouterLink to="/category" class="continue-btn">
          ← Continue Shopping
        </RouterLink>

      </section>

      <!-- Order summary -->

      <section class="order-summary">
        <h2>Order Summary</h2>

        <div class="summary-row">
          <span>Subtotal</span>
          <span>${{ totalPrice.toFixed(2) }}</span>
        </div>

        <div class="summary-row">
          <span>Shipping</span>
          <span>Free</span>
        </div>

        <div class="summary-total">
          <span>Total</span>
          <span>${{ totalPrice.toFixed(2) }}</span>
        </div>

        <button class="checkout-btn" disabled>
          Proceed to Checkout
        </button>
      </section>

    </div>

    <!-- Empty cart -->

    <div v-else class="empty-cart">
      <h2>Your cart is empty</h2>

      <p>You haven't added any books to your cart yet.</p>

      <RouterLink to="/category" class="browse-btn">
        Explore Books
      </RouterLink>
    </div>

  </main>
</template>