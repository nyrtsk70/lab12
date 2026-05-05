<template>
  <div class="api-container">
    <h1>Данные с API</h1>
    <p>Загрузка списка пользователей с сервера...</p>

    <div v-if="store.userData.length === 0" class="loading">
      Загрузка данных...
    </div>

    <ul v-else class="user-list">
      <li v-for="user in store.userData" :key="user.id" class="user-card">
        <h3>{{ user.name }}</h3>
        <p> {{ user.email }}</p>
        <p> {{ user.phone }}</p>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAppStore } from '@/stores/appStore'

const store = useAppStore()

onMounted(() => {
  store.fetchUsers() 
})
</script>

<style scoped>
.api-container { padding: 20px; }
.user-list { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 20px; }
.user-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  width: 250px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}
.loading { font-size: 18px; color: #666; margin-top: 20px; }
</style>