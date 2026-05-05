import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const appName = ref('Моё приложение')
  const userData = ref([])
  const formData = ref({
    firstName: '',
    lastName: '',
    message: ''
  })

  const getUserCount = () => {
    return userData.value.length
  }

  async function fetchUsers() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      const data = await response.json()
      userData.value = data
      console.log('Пользователи загружены:', data)
    } catch (error) {
      console.error('Ошибка:', error)
    }
  }

  async function submitForm() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
          title: formData.value.firstName,
          body: formData.value.message,
          userId: 1
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8'
        }
      })
      const data = await response.json()
      console.log('Данные отправлены:', data)
      alert('Форма успешно отправлена!')
      
      formData.value = {
        firstName: '',
        lastName: '',
        message: ''
      }
    } catch (error) {
      console.error('Ошибка:', error)
    }
  }

  return {
    appName,
    userData,
    formData,
    getUserCount,
    fetchUsers,
    submitForm
  }
})