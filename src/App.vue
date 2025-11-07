<template>
  <div class="">
    <div class="categories-grid">
      <CategoryComponent v-for="category in categories" :key="category.name" :category="category" />
    </div>
    <div class="promotion-grid">
      <PromotionComponent v-for="promotion in promotions" :key="promotion.title" :promotion="promotion" />
    </div>
    
    
  </div>
</template>
<script lang="ts">
import CategoryComponent from './components/categoryComponent.vue'
import PromotionComponent from './components/promotionComponent.vue'
export default {
  components: {
    CategoryComponent,
    PromotionComponent
  },
  data() {
    return {
      categories: [
        {
          name: 'Cake & Milk',
          productCount: 14,
          color: '#F2FCE4',
          img: 'src/assets/images/cat-13 1.png',
        },
        {
          name: 'Peach',
          productCount: 17,
          color: '#FFFCEB',
          img: 'src/assets/images/cat-11 1.png',
        },
        {
          name: 'Oganic Kiwi',
          productCount: 21,
          color: '#ECFFEC',
          img: 'src/assets/images/cat-12 1.png',
        },
        {
          name: 'Red Apple',
          productCount: 68,
          color: '#FEEFEA',
          img: 'src/assets/images/cat-9 1.png',
        },
        {
          name: 'Snack',
          productCount: 34,
          color: '#FFF3EB',
          img: 'src/assets/images/cat-3 1.png',
        },
        {
          name: 'Black Plum',
          productCount: 25,
          color: '#FFF3FF',
          img: 'src/assets/images/cat-4 1.png',
        },
        {
          name: 'Vegetable',
          productCount: 65,
          color: '#F2FCE4',
          img: 'src/assets/images/cat-1 4.png',
        },
        {
          name: 'Headphone',
          productCount: 33,
          color: '#FFFCEB',
          img: 'src/assets/images/cat-15 1.png',
        },
        {
          name: 'Cake & Milk',
          productCount: 54,
          color: '#F2FCE4',
          img: 'src/assets/images/cat-14 1.png',
        },
        {
          name: 'Orange',
          productCount: 63,
          color: '#FFF3FF',
          img: 'src/assets/images/cat-7 1.png',
        },
      ],
      promotions: [
        {
          title: 'Everyday Fresh & Clean with Our Products',
          btnColor: '#3BB77E',
          color: '#F0E9D7',
          img: 'src/assets/images/Cms-04 1.png',
          buttonColor: '#42B678',
          url: '/promotions/1',
        },
        {
          title: 'Make your Breakfast Healthy and Easy',
          btnColor: '#3BB77E',
          color: '#F2E8E9',
          img: 'src/assets/images/Cat-01 1.png',
          buttonColor: '#42B678',
          url: '/promotions/2',
        },
        {
          title: 'The best Organic Products Online',
          btnColor: '#FDC040',
          color: '#E6EAF3',
          img: 'src/assets/images/Cms-03 1.png',
          buttonColor: '#FBC040',
          url: '/promotions/3',
        },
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
