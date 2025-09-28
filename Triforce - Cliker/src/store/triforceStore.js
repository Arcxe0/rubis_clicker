import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useUserStore } from './userStore'

export const useCookieStore = defineStore('cookie', () => {
  const cookies = ref(0)
  const multiplier = ref(1)
  const machines = ref(0)
  const productionAuto = ref(0)

  const userStore = useUserStore()

  function addCookie() {
    cookies.value += multiplier.value
    const userStore = useUserStore()
    if (userStore.currentUser) userStore.updateScore(cookies.value)
    checkAchievements()
  }

  function buyUpgrade(type, cost, effect) {
    if (cookies.value >= cost) {
      cookies.value -= cost
      if (type === 'multiplier') multiplier.value += effect
      if (type === 'machine') {
        machines.value += 1
        productionAuto.value += effect
      }
      checkAchievements()
    }
  }

  function checkAchievements() {
    const userStore = useUserStore()
    if (!userStore.currentUser) return

    if (userStore.currentUser.cookies >= 100 && !userStore.currentUser.achievements.includes('Petite Bourse')) {
      userStore.currentUser.achievements.push('Petite Bourse')
    }
    if (userStore.currentUser.cookies >= 1000 && !userStore.currentUser.achievements.includes('Moyenne Bourse')) {
      userStore.currentUser.achievements.push('Moyenne Bourse')
    }
    if (userStore.currentUser.cookies >= 10000 && !userStore.currentUser.achievements.includes('Grosse Bourse')) {
      userStore.currentUser.achievements.push('Grosse Bourse')
    }
    if (machines.value >= 5 && !userStore.currentUser.achievements.includes('Faucheur de Plantes')) {
      userStore.currentUser.achievements.push('Faucheur de Plantes')
    }
    if (machines.value >= 10 && !userStore.currentUser.achievements.includes('Casseur de Pots')) {
      userStore.currentUser.achievements.push('Casseur de Pots')
    }
    if (multiplier.value >= 5 && !userStore.currentUser.achievements.includes('Master Sword ?')) {
      userStore.currentUser.achievements.push('Master Sword ?')
    }
    if (multiplier.value >= 10 && !userStore.currentUser.achievements.includes('True Master Sword !!')) {
      userStore.currentUser.achievements.push('True Master Sword !!')
    }
    if (multiplier.value >= 50 && !userStore.currentUser.achievements.includes('Ganon Slayer !!!')) {
      userStore.currentUser.achievements.push('Ganon Slayer !!!')
    }
  }

  function reset() {
    cookies.value = 0
    multiplier.value = 1
    machines.value = 0
    productionAuto.value = 0
  }

  setInterval(() => {
    cookies.value += productionAuto.value
    if (userStore.currentUser) {
      userStore.updateScore(cookies.value)
      checkAchievements()
    }
  }, 1000)

  return { cookies, multiplier, machines, productionAuto, addCookie, buyUpgrade, reset }
})