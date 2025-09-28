<template>
  <div class="leaderboard">
    <h3>Classement des joueurs</h3>
    <ul>
      <li v-for="user in leaderboard" :key="user.name">
        <span :style="{ fontWeight: userStore.currentUser?.name === user.name ? 'bold' : 'normal' }">
          {{ user.name }} : {{ user.cookies }} rubis
        </span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useUserStore } from '../store/userStore'
import { computed } from 'vue'
const userStore = useUserStore()
const leaderboard = computed(() => userStore.getLeaderboard())
</script>

<style scoped>
.leaderboard {
  margin: 2rem auto;
  max-width: 350px;
  background: linear-gradient(135deg, #3a7d2a 0%, #7ed957 100%);
  border-radius: 12px;
  padding: 1.5rem 2rem;
  box-shadow: 0 2px 8px #0003;
  color: #fff;
  font-family: 'Press Start 2P', 'Arial', sans-serif;
}
.leaderboard h3 {
  color: #ffd700;
  text-align: center;
  margin-bottom: 1rem;
}
.leaderboard ul {
  list-style: none;
  padding: 0;
}
.leaderboard li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #ffd70044;
}
.leaderboard li:last-child {
  border-bottom: none;
}
</style>