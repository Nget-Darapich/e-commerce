import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'app',
      component: () => import('@/layouts/AppLayout.vue'),
      children: [
        { path: '', 
          name: 'home', 
          component: () => import('@/views/HomeView.vue') 

        },
        {
          // path: "/categories/:categoryId",
          path: '/categories/:categoryId',
          name: 'category',
          component: () => import('@/views/CategoryView.vue'),
          props: true,
        },
        {
          // path: "/products/:productId",
          path: '/products',
          name: 'product',
          component: () => import('@/views/ProductView.vue'),
        },
      ],
    },
  ],
})

export default router
