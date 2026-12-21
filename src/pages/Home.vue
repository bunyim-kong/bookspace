<script setup>
import "../assets/pages/home.css";
import BookCard from "../components/Card.vue";

import { ref, computed } from "vue";

const categories = [
  "All Books",
  "Finance",
  "Self Development",
  "Productivity",
  "Lifestyle",
];

const selectedCategory = ref("All Books");

const filteredBooks = computed(() => {
  if (selectedCategory.value === "All Books") {
    return books;
  }

  return books.filter((book) => book.category === selectedCategory.value);
});

import book1 from "../assets/images/book-1.jpeg";
import book2 from "../assets/images/book-2.jpeg";
import book3 from "../assets/images/book-3.jpg";
import book4 from "../assets/images/book-4.jpeg";
import book5 from "../assets/images/book-5.jpeg";
import book6 from "../assets/images/book-4.webp";

const books = [
  {
    id: 1,
    image: book1,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    price: 15.99,
  },
  {
    id: 2,
    image: book2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
    price: 12.99,
  },
  {
    id: 3,
    image: book3,
    title: "Deep Work",
    author: "Cal Newport",
    category: "Productivity",
    price: 14.99,
  },
  {
    id: 4,
    image: book4,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    category: "Finance",
    price: 13.99,
  },
  {
    id: 5,
    image: book5,
    title: "Ikigai",
    author: "Héctor García & Francesc Miralles",
    category: "Lifestyle",
    price: 11.99,
  },
  {
    id: 6,
    image: book6,
    title: "Essentialism",
    author: "Greg McKeown",
    category: "Productivity",
    price: 16.99,
  },
];
</script>

<template>
  <section class="hero">
    <div class="hero-content">
      <span>YOUR NEXT CHAPTER STARTS HERE</span>

      <h1>
        Find your next <br />
        favorite book.
      </h1>

      <p>
        Discover inspiring stories, timeless classics, and new adventures. A
        world of books is waiting for you.
      </p>

      <a class="explore-btn" href="">Explore Books</a>
    </div>

    <div class="hero-image">
      <img src="../assets/images/book-hero.jpeg" alt="Collection of books" />
    </div>
  </section>

  <section class="category-section">
    <h1>Explore by Category</h1>

    <div class="category-container">
      <button
        v-for="category in categories"
        :key="category"
        class="category-btn"
        :class="{ active: selectedCategory === category }"
        @click="selectedCategory = category"
      >
        {{ category }}
      </button>
    </div>
  </section>

  <section class="book-listing">
    <div class="book-container">
        <BookCard
            v-for="book in filteredBooks"
            :key="book.id"
            :id="book.id"
            :image="book.image"
            :title="book.title"
            :author="book.author"
            :category="book.category"
            :price="book.price"
        />
    </div>
  </section>
</template>
