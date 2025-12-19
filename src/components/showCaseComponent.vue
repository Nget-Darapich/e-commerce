<template>
  <div class="newsletter-container">
    <div class="diagonal-line"></div>
    
    <div class="content-section">
      <h2 class="headline">Don't miss amazing grocery deals</h2>
      <p class="subheading">Sign up for the daily newsletter</p>
      
      <div class="subscription-form">
        <div class="email-input-wrapper">
          
          <input 
            type="email" 
            v-model="email" 
            placeholder="Your email address"
            class="email-input"
            @keyup.enter="subscribe"
          />
        </div>
        <button 
          class="subscribe-button" 
          @click="subscribe"
          :disabled="isSubscribing"
        >
          {{ isSubscribing ? 'Subscribing...' : 'Subscribe' }}
        </button>
      </div>
    </div>
    
    <div class="image-section">
      <img 
        src="../assets/images/fresh-apples-shopping-mesh-bag-with-branch-apples-removebg1.png" 
        alt="Fresh apples in a reusable mesh bag" 
        class="grocery-image"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const email = ref<string>('');
const isSubscribing = ref<boolean>(false);

const subscribe = async () => {
  if (!isValidEmail(email.value)) {
    alert('Please enter a valid email address');
    return;
  }
  
  isSubscribing.value = true;
  
  try {

    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert('Thank you for subscribing! You\'ll receive our daily deals.');
    email.value = '';
  } catch {
    alert('Something went wrong. Please try again.');
  } finally {
    isSubscribing.value = false;
  }
};

const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
</script>

<style scoped>
.newsletter-container {
  position: relative;
  display: flex;
  align-items: center;
  gap: 300px;
  margin-top: 30px;
  margin-bottom: 30px;
  background-color: #FEF6E7;
  border-radius: 12px;
  overflow: hidden;
  padding-left: 60px;
  padding-right: 60px;
  min-height: 200px;
}

.diagonal-line {
  position: absolute;
  top: -20px;
  left: -20px;
  width: 200px;
  height: 200px;
  transform: rotate(45deg);
  z-index: 1;
}

.content-section {
  flex: 1;
  max-width: 500px;
  z-index: 2;
}

.headline {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1F2937;
  margin-bottom: 16px;
  line-height: 1.2;
}

.subheading {
  font-size: 1rem;
  color: #6B7280;
  margin-bottom: 24px;
  line-height: 1.5;
}

.subscription-form {
  display: flex;
  gap: 12px;
  align-items: center;
}

.email-input-wrapper {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
}

.email-input-wrapper svg {
  position: absolute;
  left: 12px;
  width: 16px;
  height: 16px;
  stroke: #9CA3AF;
  pointer-events: none;
}

.email-input {
  width: 100%;
  padding: 12px 12px 12px 36px;
  border: 1px solid #D1D5DB;
  border-radius: 24px;
  font-size: 14px;
  color: #1F2937;
  outline: none;
  transition: border-color 0.2s ease;
}

.email-input:focus {
  border-color: #3B82F6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
}

.email-input::placeholder {
  color: #9CA3AF;
  font-size: 14px;
}

.subscribe-button {
  background-color: #10B981;
  color: white;
  border: none;
  border-radius: 24px;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
  white-space: nowrap;
}

.subscribe-button:hover:not(:disabled) {
  background-color: #059669;
  transform: translateY(-1px);
}

.subscribe-button:disabled {
  background-color: #9CA3AF;
  cursor: not-allowed;
  transform: none;
}



.grocery-image {
  width: 197x;
  height: auto;
  border-radius: 12px;


}

.newsletter-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0.1;
  pointer-events: none;
  z-index: 1;
}
</style>