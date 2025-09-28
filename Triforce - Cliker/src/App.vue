<script setup>
import Clicker from './components/Clicker.vue'
import User from './components/User.vue'
import Leaderboard from './components/Leaderboard.vue'
</script>

<template>
  <div class="main-layout">
    <div class="left-panel">
      <Clicker />
    </div>
    <div class="right-panel">
      <User />
      <Leaderboard />
    </div>
  </div>
</template>

<style scoped>
.main-layout {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  max-width: 1200px;
  margin: 3rem auto 0 auto;
  gap: 2rem;
}

template {
  background: url('../img/fond.jpg') center center fixed;
}

.left-panel, .right-panel {
  flex: 1 1 0;
}
.right-panel {
  min-width: 300px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
@media (max-width: 900px) {
  .main-layout {
    flex-direction: column;
    align-items: center;
  }
  .right-panel {
    align-items: center;
    margin-top: 2rem;
  }
}
</style>