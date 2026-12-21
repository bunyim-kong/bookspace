<script setup>
import '../assets/components/card.css'

defineProps({
  id: Number,
  image: String,
  title: String,
  author: String,
  category: String,
  price: Number
})
</script>

<template>
  <div class="book-card">
    <img :src="image" :alt="title" />

    <div class="book-info">
      <span class="book-category">{{ category }}</span>

      <h2 class="book-title">{{ title }}</h2>

      <p class="book-author">{{ author }}</p>

      <h3 class="book-price">${{ price.toFixed(2) }}</h3>

      <RouterLink
        :to="`/book/${id}`"
        class="detail-btn"
      >
        View Details
      </RouterLink>
    </div>
  </div>
</template>