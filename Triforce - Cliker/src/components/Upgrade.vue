<template>
  <div class="upgrades">
    <button class="zelda-btn" @click="buyMultiplier" :disabled="store.cookies < multiplierCost">
      Multiplier x{{ nextMultiplier }} ({{ multiplierCost }} cookies)
    </button><br/><br/>
    <button class="zelda-btn" @click="buyMachine" :disabled="store.cookies < machineCost">
      Machine (+1/sec) ({{ machineCost }} cookies)
    </button>
  </div>
</template>

<script setup>
import { useCookieStore } from '../store/triforceStore'
import { computed } from 'vue'
const store = useCookieStore()

const multiplierCost = computed(() => 50 * store.multiplier)
const nextMultiplier = computed(() => store.multiplier + 1)
const machineCost = computed(() => 100 * (store.machines + 1))

function buyMultiplier() {
  store.buyUpgrade('multiplier', multiplierCost.value, 1)
}
function buyMachine() {
  store.buyUpgrade('machine', machineCost.value, 1)
}
</script>
<style scoped>
.zelda-btn {
  background: linear-gradient(90deg, #797d2a 0%, #bdd957 100%);
  color: #ffd700;
  border: 2px solid #ffd700;
  border-radius: 8px;
  font-size: 1rem;
  padding: 0.5rem 1.5rem;
  cursor: pointer;
  font-family: inherit;
  box-shadow: 0 2px 8px #0002;
  transition: background 0.2s, transform 0.1s;
}

.zelda-btn:disabled{
  background: linear-gradient(90deg, #897777 0%, #e0c6c6 100%);
  color: #ffd700;
  border: 2px solid #ffd700;
  border-radius: 8px;
  font-size: 1rem;
  padding: 0.5rem 1.5rem;
  cursor: pointer;
  font-family: inherit;
  box-shadow: 0 2px 8px #0002;
  transition: background 0.2s, transform 0.1s;
}
</style>