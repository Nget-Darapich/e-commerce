<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '@/stores/productStore'
import PageHeader from '@/components/pageHeader.vue'

const route = useRoute()
const productStore = useProductStore()

const categoryId = Number(route.params.categoryId)

onMounted(async () => {
  if (productStore.categories.length === 0) {
    const res = await fetch('http://localhost:3000/api/categories')
    productStore.categories = await res.json()
  }
})

const category = computed(() =>
  productStore.categories.find(c => c.id === categoryId)
)
</script>

<template>
  <PageHeader v-if="category" :category="category" />
</template>
