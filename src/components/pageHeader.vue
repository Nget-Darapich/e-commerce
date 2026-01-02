<template>
  <div class="center">
    <div class="page-header">
      <div class="category-name">{{ category.name }}</div>
      <div class="breadcrumb">
        <p class="breadcrumb-item">
          <router-link to="/">Home</router-link>
          <span class="arrow">></span>
        </p>
        <p class="breadcrumb-item">
            <span>Categories</span>
            <span class="arrow">></span>
        </p>
        <p class="breadcrumb-item">{{ category.name }}</p>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'PageHeader',
  props: {
    category: {
      type: Object,
      required: true,
    },
  },
}
</script>
<style scoped>
.breadcrumb-item a {
  text-decoration: none;
  color: gray;
}
.arrow {
    padding-left: 10px;
}
.center {
  display: flex;
  justify-content: center;
}
.page-header {
  width: 1808px;
  height: 200px;
  background-size: cover;
  background-position: center;
  background-color: #3bb77e33;
  background-image: url('../assets/images/doodle.png');
  display: flex;
  gap: 10px;
  flex-direction: column;
  justify-content: center;
  padding-top: 40px;
  border-radius: 10px;
}
.category-name {
  margin-left: 60px;
  font-weight: 700;
  font-size: 36px;
}
.breadcrumb {
  display: flex;
  gap: 10px;
  margin-left: 60px;
}
.breadcrumb-item {
  font-size: 16px;
  color: gray;
}
</style>
