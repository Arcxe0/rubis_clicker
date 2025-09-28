import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const users = ref([])
  const currentUser = ref(null)

  function addUser(name) {
    let user = users.value.find(u => u.name === name)
    if (!user) {
      user = { name, cookies: 0, achievements: []}
      users.value.push(user)
    }
    currentUser.value = user
  }

  function updateScore(cookies) {
    if (currentUser.value) currentUser.value.cookies = cookies
  }

  function getLeaderboard() {
    return [...users.value].sort((a, b) => b.cookies - a.cookies)
  }

  return { users, currentUser, addUser, updateScore, getLeaderboard }
})