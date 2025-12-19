<template>
  <header>
   <HeaderComponent/>
  </header>
  <main>
    <router-view></router-view>
  </main>
</template>
<script setup lang="ts">
import HeaderComponent from '@/components/HeaderComponent.vue';

</script>
