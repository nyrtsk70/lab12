<template>
  <div class="home-container">
    <h1> Главная страница</h1>
    
    <div class="info-box">
      <h2>Здесь написана очень важная информация</h2>
      <p>И здесь тоже</p>
      <p>И даже</p>
      
      <p>Название приложения: <strong>{{ store.appName }}</strong></p>
    </div>
  </div>
</template>

<script setup>
import { useAppStore } from '@/stores/appStore'
const store = useAppStore()
</script>

<style scoped>
.home-container {
  padding: 20px;
  text-align: center;
}
.info-box {
  background: #f4f4f4;
  padding: 20px;
  border-radius: 10px;
  margin-top: 20px;
  display: inline-block;
}
</style>