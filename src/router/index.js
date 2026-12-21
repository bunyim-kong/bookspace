import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import Category from '../pages/Category.vue'
import BookDetail from '../pages/BookDetail.vue'
import Cart from '../pages/Cart.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: Home
    },
    {
      path: '/category',
      component: Category
    },
    {
      path: '/book/:id',
      component: BookDetail
    },
    {
      path: '/cart',
      component: Cart
    }
  ]
})

export default router