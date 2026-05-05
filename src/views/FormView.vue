<template>
  <div class="form-container">
    <h1>Отправка данных</h1>
    <p>Заполните форму для отправки POST-запроса.</p>

    <form class="contact-form" @submit.prevent="submitData">
      <div class="input-group">
        <label>Имя:</label>
        <input type="text" v-model="store.formData.firstName" placeholder="Введите имя" required />
      </div>

      <div class="input-group">
        <label>Сообщение:</label>
        <textarea v-model="store.formData.message" placeholder="Введите сообщение" required></textarea>
      </div>

      <button type="submit" class="btn-submit">Отправить</button>
    </form>
  </div>
</template>

<script setup>
import { useAppStore } from '@/stores/appStore'

const store = useAppStore()

function submitData() {
  store.submitForm() 
}
</script>

<style scoped>
.form-container { padding: 20px; max-width: 500px; margin: 0 auto; }
.input-group { margin-bottom: 15px; }
label { display: block; margin-bottom: 5px; font-weight: bold; }
input, textarea { width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 5px; }
.btn-submit {
  background: #42b883;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
}
.btn-submit:hover { background: #35495e; }
</style>