<script setup>
import '../assets/components/card.css'

defineProps({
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
      <h3 class="book-price">${{ price }}</h3>

      <a class="detail-btn" href="#">View Details</a>
    </div>
  </div>
</template>