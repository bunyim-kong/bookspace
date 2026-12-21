<script setup>
import { ref, computed } from 'vue'
import '../assets/pages/category.css'
import BookCard from '../components/Card.vue'

import book1 from '../assets/images/book-1.jpeg'
import book2 from '../assets/images/book-2.jpeg'
import book3 from '../assets/images/book-3.jpg'
import book4 from '../assets/images/book-4.jpeg'
import book5 from '../assets/images/book-5.jpeg'
import book6 from '../assets/images/book-4.webp'

const books = [
  {
    id: 1,
    image: book1,
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'Finance',
    price: 15.99
  },
  {
    id: 2,
    image: book2,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self Development',
    price: 12.99
  },
  {
    id: 3,
    image: book3,
    title: 'Deep Work',
    author: 'Cal Newport',
    category: 'Productivity',
    price: 14.99
  },
  {
    id: 4,
    image: book4,
    title: 'Rich Dad Poor Dad',
    author: 'Robert Kiyosaki',
    category: 'Finance',
    price: 13.99
  },
  {
    id: 5,
    image: book5,
    title: 'Ikigai',
    author: 'Héctor García & Francesc Miralles',
    category: 'Lifestyle',
    price: 11.99
  },
  {
    id: 6,
    image: book6,
    title: 'Essentialism',
    author: 'Greg McKeown',
    category: 'Productivity',
    price: 16.99
  }
]

const categories = [
  'All Books',
  'Finance',
  'Self Development',
  'Productivity',
  'Lifestyle'
]

const search = ref('')
const selectedCategory = ref('All Books')

const filteredBooks = computed(() => {
  return books.filter(book => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.value.trim().toLowerCase()) ||
      book.author.toLowerCase().includes(search.value.trim().toLowerCase())

    const matchesCategory =
      selectedCategory.value === 'All Books' ||
      book.category === selectedCategory.value

    return matchesSearch && matchesCategory
  })
})

function clearFilters() {
  search.value = ''
  selectedCategory.value = 'All Books'
}
</script>

<template>
  <main class="category-page">

    <section class="category-header">
      <h1>Explore Books</h1>
      <p>Discover your next favorite book.</p>
    </section>

    <section class="filter-container">
      <input
        type="text"
        v-model="search"
        placeholder="Search by title or author..."
        class="search-input"
      />

      <select
        v-model="selectedCategory"
        class="category-select"
      >
        <option
          v-for="category in categories"
          :key="category"
          :value="category"
        >
          {{ category }}
        </option>
      </select>
    </section>

    <section class="category-listing">

      <div
        v-if="filteredBooks.length > 0"
        class="book-container"
      >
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

      <div v-else class="empty-state">
        <h2>No books found</h2>

        <p>
          Try searching with a different keyword
          or selecting another category.
        </p>

        <button
          class="clear-btn"
          @click="clearFilters"
        >
          Clear Filters
        </button>
      </div>

    </section>

  </main>
</template>