<template>
  <div class="achievements">
    <h3>Succès débloqués</h3>
    <ul>
      <li v-for="ach in achievements" :key="ach">
        <img src="../../img/Rubis_Vert.png" alt="Rubis" class="rubis-icon" />
        <span class="ach-text">{{ ach }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useUserStore } from '../store/userStore'
import { computed } from 'vue'
const userStore = useUserStore()
const achievements = computed(() =>
  userStore.currentUser ? userStore.currentUser.achievements : []
)
</script>

<style scoped>
.achievements {
  margin: 2rem auto;
  max-width: 350px;
  background: linear-gradient(135deg, #3a7d2a 0%, #7ed957 100%);
  border-radius: 12px;
  padding: 1rem 2rem;
  box-shadow: 0 2px 8px #0003;
  color: #fff;
  font-family: 'Press Start 2P', 'Arial', sans-serif;
}
.achievements h3 {
  color: #ffd700;
  text-align: center;
  margin-bottom: 1rem;
  text-shadow: 1px 1px 2px #000;
}
.achievements ul {
  list-style: none;
  padding: 0;
}
.achievements li {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  background: rgba(0,0,0,0.15);
  border-radius: 8px;
  padding: 0.5rem 1rem;
  box-shadow: 0 1px 4px #0002;
}
.rubis-icon {
  width: 32px;
  height: 32px;
  margin-right: 1rem;
  filter: drop-shadow(0 0 6px #00ff00);
}
.ach-text {
  font-size: 1rem;
  color: #ffd700;
  text-shadow: 1px 1px 2px #000;
}
</style>