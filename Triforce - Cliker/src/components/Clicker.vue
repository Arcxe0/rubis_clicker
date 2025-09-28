<template>
  <div class="clicker">
    <h2>Triforce Clicker</h2>
    <p class="score">Rubis : {{ store.cookies }}</p>
    <button class="rubis-btn" :class="rubisClass" @click="store.addCookie">
      <img :src="rubisImage" alt="Rubis Zelda" />
    </button><br/><br/>
    <Upgrade />
    <Achievements />
  </div>
</template>

<script setup>
import { useCookieStore } from '../store/triforceStore'
import Upgrade from './Upgrade.vue'
import Achievements from './Achievements.vue'
import rubisVert from '../../img/Rubis_Vert.png'
import rubisOr from '../../img/Rubis_Or.png'
import rubisViolet from '../../img/Rubis_Violet.png'
import { computed } from 'vue'
const store = useCookieStore()

const rubisImage = computed(() => {
  if (store.cookies >= 300) return rubisOr
  if (store.cookies >= 50) return rubisViolet
  return rubisVert
})

const rubisClass = computed(() => {
  if (store.cookies >= 300) return 'rubis-or'
  if (store.cookies >= 50) return 'rubis-violet'
  return 'rubis-vert'
})
</script>

<style scoped>
.clicker {
  text-align: center;
  margin-top: 2rem;
  background: linear-gradient(135deg, #2e8b57 0%, #a3d977 100%);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 16px #0003;
  font-family: 'Press Start 2P', 'Arial', sans-serif;
}
.score {
  font-size: 1.5rem;
  color: #ffd700;
  text-shadow: 1px 1px 2px #000;
}
.rubis-btn {
  background: none;
  border: none;
  cursor: pointer;
  margin-top: 1rem;
  transition: transform 0.1s;
}
.rubis-btn img {
  width: 80px;
  height: 80px;
  filter: drop-shadow(0 0 8px #00ff00);
}
.rubis-btn:active img {
  transform: scale(0.95);
  filter: drop-shadow(0 0 16px #00ff00);
}

.rubis-vert img {
  filter: drop-shadow(0 0 8px #00ff00);
}
.rubis-vert:active img {
  filter: drop-shadow(0 0 16px #00ff00);
}

.rubis-violet img {
  filter: drop-shadow(0 0 8px #8a2be2);
}
.rubis-violet:active img {
  filter: drop-shadow(0 0 16px #8a2be2);
}

.rubis-or img {
  filter: drop-shadow(0 0 8px #ffd700);
}
.rubis-or:active img {
  filter: drop-shadow(0 0 16px #ffd700);
}
</style>