<template>
  <div class="user-login">
    <h2>Connexion joueur</h2>
    <div class="login-form">
      <input v-model="username" placeholder="Nom d'utilisateur" class="zelda-input" />
      <button @click="login" class="zelda-btn">Se connecter</button>
    </div>
    <div v-if="userStore.currentUser" class="user-info">
      <span>
        <img src="../../img/Rubis_Vert.png" alt="Rubis" class="user-icon" />
        Connecté en tant que : <strong>{{ userStore.currentUser.name }}</strong>
        <span class="role">({{ userStore.currentUser.role || 'Joueur' }})</span>
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '../store/userStore'
import { useCookieStore } from '../store/triforceStore'
const userStore = useUserStore()
const cookieStore = useCookieStore()
const username = ref('')

function login() {
  if (username.value.trim()) {
    userStore.addUser(username.value.trim())
    userStore.users.forEach(u => u.cookies = u.cookies)
    cookieStore.cookies = userStore.currentUser.cookies
    username.value = ''
  }
}
</script>

<style scoped>
.user-login {
  margin: 2rem auto;
  max-width: 350px;
  background: linear-gradient(135deg, #3a7d2a 0%, #7ed957 100%);
  border-radius: 12px;
  padding: 1.5rem 2rem;
  box-shadow: 0 2px 8px #0003;
  color: #fff;
  font-family: 'Press Start 2P', 'Arial', sans-serif;
}
.user-login h2 {
  color: #ffd700;
  text-align: center;
  margin-bottom: 1rem;
  text-shadow: 1px 1px 2px #000;
}
.login-form {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 1rem;
}
.zelda-input {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: 2px solid #ffd700;
  background: #fff;
  color: #3a7d2a;
  font-size: 1rem;
  font-family: inherit;
  box-shadow: 0 1px 4px #0002;
  outline: none;
  transition: border 0.2s;
}
.zelda-input:focus {
  border-color: #7ed957;
}
.zelda-btn {
  background: linear-gradient(90deg, #3a7d2a 0%, #7ed957 100%);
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
.zelda-btn:active {
  transform: scale(0.97);
  background: linear-gradient(90deg, #7ed957 0%, #3a7d2a 100%);
}
.admin-btn {
  margin-top: 1rem;
  background: linear-gradient(90deg, #ffd700 0%, #d9a300 100%);
  color: #3a7d2a;
  border-color: #3a7d2a;
}
.user-info {
  margin-top: 1rem;
  text-align: center;
  background: rgba(0,0,0,0.15);
  border-radius: 8px;
  padding: 0.5rem 1rem;
  box-shadow: 0 1px 4px #0002;
}
.user-icon {
  width: 24px;
  height: 24px;
  margin-right: 0.5rem;
  vertical-align: middle;
  filter: drop-shadow(0 0 4px #00ff00);
}
.role {
  color: #ffd700;
  margin-left: 0.5rem;
}
</style>