<script setup>
import '../assets/components/footer.css'
</script>

<template>
  <footer class="footer">
    <div class="footer-container">

      <div class="footer-brand">
        <h2>BookSpace.</h2>
        <p>
          Discover your next favorite book
          and make every chapter count.
        </p>
      </div>

      <div class="footer-column">
        <h3>Quick Links</h3>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/categories">Categories</RouterLink>
        <RouterLink to="/about">About Us</RouterLink>
      </div>

      <div class="footer-column">
        <h3>Categories</h3>
        <RouterLink to="/categories">Finance</RouterLink>
        <RouterLink to="/categories">Self Development</RouterLink>
        <RouterLink to="/categories">Productivity</RouterLink>
      </div>

      <div class="footer-column">
        <h3>Contact Us</h3>
        <p>hello@bookspace.example</p>
        <p>Phnom Penh, Cambodia</p>
      </div>

    </div>

    <div class="footer-bottom">
      <p>
        &copy; {{ new Date().getFullYear() }}
        BookSpace. All rights reserved.
      </p>
    </div>
  </footer>
</template>