<template>
  <div>
    <!-- Groups menu (uses store groups when no tabs prop passed) -->
    <MenuComponent storeKey="category" title="Featured Categories"/>

    <!-- Show/hide categories grid based on data -->
    <div v-show="productStore.categories.length > 0" class="categories-grid">
      <CategoryComponent 
        v-for="category in filteredCategories" 
        :key="category.name" 
        :category="category" 
      />
    </div>

    <!-- Promotions -->
    <div v-show="productStore.promotions.length > 0" class="promotion-grid">
      <PromotionComponent
        v-for="promotion in productStore.promotions"
        :key="promotion.title"
        :promotion="promotion"
      />
    </div>

    <!-- Popular products menu (prop-driven tabs) -->
    <MenuComponent storeKey="product" titile="Popular Products" />

    <!-- Products grid -->
    <div class="products-grid" v-show="filteredProducts.length > 0">
      <ProductComponent
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
        @add-to-cart="onAddToCart"
      />
    </div>
  </div>
</template>

<script lang="ts">
import MenuComponent from './components/menuComponent.vue'
import CategoryComponent from './components/categoryComponent.vue'
import PromotionComponent from './components/promotionComponent.vue'
import ProductComponent from './components/productComponent.vue'
import { useProductStore, type Product } from '@/stores/productStore'
import { onMounted, computed } from 'vue'

export default {
  components: {
    MenuComponent,
    CategoryComponent,
    PromotionComponent,
    ProductComponent,
  },
  setup() {
    const productStore = useProductStore()

    const filteredCategories = computed(() => {
      return productStore.getCategoriesByGroup(productStore.selectedCategoryGroup)
    })

    const filteredProducts = computed(() => {
      return productStore.getProductsByGroup(productStore.selectedProductGroup)
    }) 

    const onAddToCart = (product: Product) => {
      console.log('Add to cart', product)
    }

    onMounted(async () => {
      try {
        const catRes = await fetch('http://localhost:3000/api/categories')
        productStore.categories = await catRes.json()

        const promoRes = await fetch('http://localhost:3000/api/promotions')
        productStore.promotions = await promoRes.json()

        const groupRes = await fetch('http://localhost:3000/api/groups')
        productStore.groups = await groupRes.json()

        const prodRes = await fetch('http://localhost:3000/api/products')
        productStore.products = await prodRes.json()

        console.log('All data loaded into store')
      } catch (error) {
        console.error('Failed to load data:', error)
      }
    })

    return {
      productStore,
      filteredCategories,
      filteredProducts,
      onAddToCart
    }
  },
}
</script>

<style scoped>
.categories-grid {
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 20px;
  flex-wrap: wrap;
}
.promotion-grid {
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 20px;
  flex-wrap: wrap;
}
.products-grid {
  display: flex;
  justify-content: center;
  gap: 40px;
  padding: 40px;
  flex-wrap: wrap;
}
</style>