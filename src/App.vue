<template>
  <div class="">
    <div class="categories-grid">
      <CategoryComponent v-for="category in categories" :key="category.name" :category="category" />
    </div>
    <div class="promotion-grid">
      <PromotionComponent
        v-for="promotion in promotions"
        :key="promotion.title"
        :promotion="promotion"
      />
    </div>
  </div>
</template>
<script lang="ts">
import CategoryComponent from './components/categoryComponent.vue'
import PromotionComponent from './components/promotionComponent.vue'
import axios from 'axios'

export default {
  components: {
    CategoryComponent,
    PromotionComponent,
  },
  methods: {
    // Add this methods object
    async fetchCategories() {
      try {
        // Make the API call to the backend
        const response = await axios.get('http://localhost:3000/api/categories')
        // Update the local data property with the response
        this.categories = response.data // Assuming the API returns the array directly
        console.log('Categories fetched:', response.data) // Optional: Check the data in console
      } catch (error) {
        console.error('Error fetching categories:', error)
        // Optionally, you could set an error message or handle the failure
      }
    },
    async fetchPromotions() {
      try {
        // Make the API call to the backend
        const response = await axios.get('http://localhost:3000/api/promotions')
        // Update the local data property with the response
        this.promotions = response.data // Assuming the API returns the array directly
        console.log('Promotions fetched:', response.data) // Optional: Check the data in console
      } catch (error) {
        console.error('Error fetching promotions:', error)
        // Optionally, you could set an error message or handle the failure
      }
    },
  },
  mounted() {
    // Add this mounted hook
    // Fetch data when the component is mounted (loaded)
    this.fetchCategories()
    this.fetchPromotions()
  },
  data() {
    return {
      categories: [
        // {
        //   name: 'Cake & Milk',
        //   productCount: 14,
        //   color: '#F2FCE4',
        //   image: 'src/assets/images/cat-13 1.png',
        // },
        // {
        //   name: 'Peach',
        //   productCount: 17,
        //   color: '#FFFCEB',
        //   image: 'src/assets/images/cat-11 1.png',
        // },
        // {
        //   name: 'Oganic Kiwi',
        //   productCount: 21,
        //   color: '#ECFFEC',
        //   image: 'src/assets/images/cat-12 1.png',
        // },
        // {
        //   name: 'Red Apple',
        //   productCount: 68,
        //   color: '#FEEFEA',
        //   image: 'src/assets/images/cat-9 1.png',
        // },
        // {
        //   name: 'Snack',
        //   productCount: 34,
        //   color: '#FFF3EB',
        //   image: 'src/assets/images/cat-3 1.png',
        // },
        // {
        //   name: 'Black Plum',
        //   productCount: 25,
        //   color: '#FFF3FF',
        //   image: 'src/assets/images/cat-4 1.png',
        // },
        // {
        //   name: 'Vegetable',
        //   productCount: 65,
        //   color: '#F2FCE4',
        //   image: 'src/assets/images/cat-1 4.png',
        // },
        // {
        //   name: 'Headphone',
        //   productCount: 33,
        //   color: '#FFFCEB',
        //   image: 'src/assets/images/cat-15 1.png',
        // },
        // {
        //   name: 'Cake & Milk',
        //   productCount: 54,
        //   color: '#F2FCE4',
        //   image: 'src/assets/images/cat-14 1.png',
        // },
        // {
        //   name: 'Orange',
        //   productCount: 63,
        //   color: '#FFF3FF',
        //   image: 'src/assets/images/cat-7 1.png',
        // },
      ],
      promotions: [
        // {
        //   title: 'Everyday Fresh & Clean with Our Products',
        //   color: '#F0E9D7',
        //   image: 'src/assets/images/Cms-04 1.png',
        //   buttonColor: '#3BB77E',
        //   url: '/promotions/1',
        // },
        // {
        //   title: 'Make your Breakfast Healthy and Easy',
        //   color: '#F2E8E9',
        //   image: 'src/assets/images/Cat-01 1.png',
        //   buttonColor: '#3BB77E',
        //   url: '/promotions/2',
        // },
        // {
        //   title: 'The best Organic Products Online',
        //   color: '#E6EAF3',
        //   image: 'src/assets/images/Cms-03 1.png',
        //   buttonColor: '#FDC040',
        //   url: '/promotions/3',
        // },
      ],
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
}
.promotion-grid {
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 20px;
}
</style>
