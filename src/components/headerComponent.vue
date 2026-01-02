<template>
  <header class="header">
    <!-- Top Header -->
    <div class="top-header">
      <div class="container">
        <!-- Logo Section -->
        <div class="logo-section">
          <img src="../assets/images/Logo.png" alt="Melon Mart & Grocery" class="logo" />
        </div>

        <!-- Search Box Section -->
        <div class="search-section">
          <SearchBoxComponent />
        </div>

        <!-- User Actions Section -->
        <div class="user-actions">
          <div class="action-item">
            <img src="../assets/images/fi-rs-user.png" alt="">
            <span>Account</span>
          </div>
          <div class="action-item">
           <img src="../assets/images/icon-compare1.png" alt="">
            <span>Compare</span>
          </div>
          <div class="action-item">
            <img src="../assets/images/fi-rs-heart.png" alt="">
            <span>Wishlist</span>
          </div>
          <div class="action-item">
            <img src="../assets/images/fi-rs-shopping-cart.png" alt="">
            <span>Cart</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Navigation -->
    <div class="bottom-nav">
      <div class="container">
        <!-- Browse All Categories Button -->
        <button class="browse-categories-btn">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 4H12M4 8H12M4 12H12" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Browse All Categories</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 9L6 6L9 9" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <!-- Main Navigation Links -->
        <nav class="main-nav">
          <ul>
            <li>
              <a href="#"><img src="../assets/images/fi-rs-flame1.png" alt="">Hot Deals</a>
            </li>
            <li><a href="#">Home</a></li>
            <li>
              <a href="#" class="has-dropdown">Food <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 9L6 6L9 9" stroke="#1F2937" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
            </li>
            <li>
              <a href="#" class="has-dropdown">Vegetables <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 9L6 6L9 9" stroke="#1F2937" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
            </li>
            <li><a href="#">Drink</a></li>
            <li><a href="#">Cookies</a></li>
            <li>
              <a href="#" class="has-dropdown">Meat & Seafood <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 9L6 6L9 9" stroke="#1F2937" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
            </li>
            <li><a href="#">Bakery</a></li>
          </ul>
        </nav>

        <!-- Support Contact -->
        <div class="support-contact">
          <img src="../assets/images/fi-rs-headset1.png" alt="">
          <div class="contact-info">
            <div class="phone-number">099 777 888</div>
            <div class="support-text">24/7 Support Center</div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import SearchBoxComponent from './searchBoxComponent.vue';
</script>

<style scoped>
.header {
  background-color: #ffffff;
  border-bottom: 1px solid #E5E7EB;
}

.top-header {
  padding: 16px 0;
  border-bottom: 1px solid #E5E7EB;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo-section {
  display: flex;
  align-items: center;
}

.logo {
  height: 40px;
  width: auto;
}

.search-section {
  flex: 1;
  margin: 0 24px;
}

.user-actions {
  display: flex;
  gap: 24px;
  align-items: center;
}

.action-item {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #1F2937;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s ease;
}

.action-item:hover {
  color: #10B981;
}

.action-item svg {
  width: 20px;
  height: 20px;
  stroke: #1F2937;
  transition: stroke 0.2s ease;
}

.action-item:hover svg {
  stroke: #10B981;
}

.bottom-nav {
  padding: 12px 0;
  background-color: #ffffff;
}

.browse-categories-btn {
  background-color: #10B981;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: background-color 0.2s ease;
}

.browse-categories-btn:hover {
  background-color: #059669;
}

.browse-categories-btn svg {
  width: 16px;
  height: 16px;
}

.main-nav ul {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 24px;
}

.main-nav a {
  color: #1F2937;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s ease;
  display: flex;
  align-items: center;
  gap: 4px;
}

.main-nav a:hover {
  color: #10B981;
}

.main-nav .has-dropdown {
  position: relative;
}

.main-nav .has-dropdown svg {
  width: 12px;
  height: 12px;
  margin-left: 4px;
  stroke: #1F2937;
  transition: transform 0.2s ease;
}

.main-nav .has-dropdown:hover svg {
  transform: rotate(180deg);
}

.support-contact {
  display: flex;
  align-items: center;
  gap: 12px;
}

.support-contact svg {
  width: 24px;
  height: 24px;
  stroke: #1F2937;
}

.contact-info {
  display: flex;
  flex-direction: column;
}

.phone-number {
  color: #10B981;
  font-size: 16px;
  font-weight: 600;
}

.support-text {
  color: #6B7280;
  font-size: 12px;
  margin-top: 2px;
}

</style>