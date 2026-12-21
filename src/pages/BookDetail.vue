<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import "../assets/pages/book-detail.css";

import book1 from "../assets/images/book-1.jpeg";
import book2 from "../assets/images/book-2.jpeg";
import book3 from "../assets/images/book-3.jpg";
import book4 from "../assets/images/book-4.jpeg";
import book5 from "../assets/images/book-5.jpeg";
import book6 from "../assets/images/book-4.webp";

const route = useRoute();

const books = [
  {
    id: 1,
    image: book1,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    price: 15.99,
    description:
      "Explore how human behavior, emotions, and personal experiences influence our relationship with money.",
  },
  {
    id: 2,
    image: book2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
    price: 12.99,
    description:
      "Learn how small daily habits can lead to meaningful improvements in your life.",
  },
  {
    id: 3,
    image: book3,
    title: "Deep Work",
    author: "Cal Newport",
    category: "Productivity",
    price: 14.99,
    description:
      "Discover how focused work can help you improve your productivity and develop valuable skills.",
  },
  {
    id: 4,
    image: book4,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    category: "Finance",
    price: 13.99,
    description:
      "Explore different perspectives on money, financial education, assets, and building wealth.",
  },
  {
    id: 5,
    image: book5,
    title: "Ikigai",
    author: "Héctor García & Francesc Miralles",
    category: "Lifestyle",
    price: 11.99,
    description:
      "Explore the Japanese concept of finding purpose, happiness, and meaning in everyday life.",
  },
  {
    id: 6,
    image: book6,
    title: "Essentialism",
    author: "Greg McKeown",
    category: "Productivity",
    price: 16.99,
    description:
      "Learn how to focus on what truly matters and eliminate unnecessary distractions.",
  },
];

const book = computed(() => {
  return books.find((book) => book.id === Number(route.params.id));
});

function addToCart() {
  if (!book.value) return;

  const cart = JSON.parse(localStorage.getItem("cart") || "[]");

  const existingBook = cart.find((item) => item.id === book.value.id);

  if (existingBook) {
    existingBook.quantity++;
  } else {
    cart.push({
      ...book.value,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Book added to cart successfully!");
}
</script>

<template>
  <main class="book-detail-page">
    <div v-if="book">
      <div class="breadcrumb">
        <RouterLink to="/">Home</RouterLink>
        <span>/</span>
        <RouterLink to="/category">Books</RouterLink>
        <span>/</span>
        <span>{{ book.title }}</span>
      </div>

      <section class="book-detail">
        <div class="detail-image">
          <img :src="book.image" :alt="book.title" />
        </div>

        <div class="detail-content">
          <span class="detail-category">
            {{ book.category }}
          </span>

          <h1>{{ book.title }}</h1>

          <p class="detail-author">By {{ book.author }}</p>

          <h2 class="detail-price">${{ book.price.toFixed(2) }}</h2>

          <div class="detail-description">
            <h3>Description</h3>
            <p>{{ book.description }}</p>
          </div>

          <button class="cart-btn" @click="addToCart">Add to Cart</button>

          <RouterLink to="/category" class="back-btn">
            ← Back to Books
          </RouterLink>
        </div>
      </section>
    </div>

    <div v-else class="not-found">
      <h1>Book not found</h1>
      <p>The book you're looking for does not exist.</p>

      <RouterLink to="/category" class="back-btn"> Back to Books </RouterLink>
    </div>
  </main>
</template>
