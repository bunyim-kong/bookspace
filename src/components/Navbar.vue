<script setup>
import { ref } from 'vue'
import '../assets/components/navbar.css'

const isOpen = ref(false)

function toggleMenu() {
    isOpen.value = !isOpen.value
}
</script>

<template>
    <header class="header">
        <div class="navbar">

            <div class="logo">Book Space</div>

            <nav class="nav-links">
                <RouterLink to="/">Home</RouterLink>
                <RouterLink to="/category">Category</RouterLink>
                <RouterLink to="/book">Book</RouterLink>
                <RouterLink to="/about">About</RouterLink>
                <RouterLink to="/contact">Contact us</RouterLink>
            </nav>

            <div class="btn">
                <a href="/cart" aria-label="Shopping cart">
                    <svg xmlns="http://www.w3.org/2000/svg"
                        fill="none" viewBox="0 0 24 24"
                        stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                    </svg>
                </a>

                <a class="sign-btn" href="/register">Sign up</a>

                <button class="menu-btn"
                    @click="toggleMenu"
                    :aria-expanded="isOpen"
                    aria-label="Toggle navigation">

                    <svg v-if="!isOpen"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none" viewBox="0 0 24 24"
                        stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M3 6h18M3 12h18M3 18h18" />
                    </svg>

                    <svg v-else
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none" viewBox="0 0 24 24"
                        stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M6 18 18 6M6 6l12 12" />
                    </svg>

                </button>
            </div>
        </div>

        <nav v-if="isOpen" class="mobile-nav">
            <RouterLink to="/" @click="isOpen = false">
                Home
            </RouterLink>

            <RouterLink to="/category" @click="isOpen = false">
                Category
            </RouterLink>

            <RouterLink to="/book" @click="isOpen = false">
                Book
            </RouterLink>

            <RouterLink to="/about" @click="isOpen = false">
                About
            </RouterLink>

            <RouterLink to="/contact" @click="isOpen = false">
                Contact us
            </RouterLink>

            <RouterLink class="sign-btn" to="/register" @click="isOpen = false">
                Sign up
            </RouterLink>
        </nav>

    </header>
</template>