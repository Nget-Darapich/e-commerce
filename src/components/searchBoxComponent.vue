<template>
  <div class="search-box">
    <div class="category-selector">
      <span class="category-text">All Categories</span>
      <img src="../assets/images/fi-rs-angle-small-down.png" alt="">
    </div>
    <div class="divider"></div>
    <input 
      type="text" 
      class="search-input" 
      placeholder="Search for items"
      v-model="searchQuery"
      @keyup.enter="handleSearch"
    />
    <button class="search-button" @click="handleSearch">
      <img src="../assets/images/fi-rs-search.png" alt="">
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// const props = defineProps({
//   placeholder: {
//     type: String,
//     default: 'Search for items'
//   },

//   categories: {
//     type: Array,
//     default: () => ['All Categories', 'Electronics', 'Clothing', 'Books', 'Home & Garden']
//   }
// });

const searchQuery = ref<string>('');

const emit = defineEmits(['search', 'category-change']);

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    emit('search', searchQuery.value.trim());
  }
};

// const handleCategoryChange = (category: string) => {
//   emit('category-change', category);
// };
</script>

<style scoped>
.search-box {
  display: flex;
  align-items: center;
  background-color: #ffffff;
  border: 1px solid #A7EBC0;
  border-radius: 8px;
  padding: 0 16px;
  height: 48px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.category-selector {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 8px 12px;
  color: #1F2937;
  font-weight: 600;
  font-size: 14px;
}

.category-text {
  white-space: nowrap;
}

.dropdown-icon {
  transition: transform 0.2s ease;
}

.dropdown-icon:hover {
  transform: translateY(-1px);
}

.divider {
  width: 1px;
  height: 24px;
  background-color: #D1D5DB;
  margin: 0 16px;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  color: #374151;
  padding: 0;
  background-color: transparent;
}

.search-input::placeholder {
  color: #6B7280;
  font-size: 14px;
}

.search-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: background-color 0.2s ease;
}

.search-button:hover {
  background-color: #F3F4F6;
}

.search-button svg {
  transition: transform 0.2s ease;
}

.search-button:hover svg {
  transform: scale(1.1);
}
</style>