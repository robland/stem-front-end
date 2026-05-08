<script setup>
import { ref } from "vue"
import { useAuthStore } from "@/stores/authStore"
import { useRouter } from "vue-router"

const store = useAuthStore()
const router = useRouter()

const username = ref("")
const password = ref("")

async function submit() {
  await store.login({ username: username.value, password: password.value })

  if (store.isAuthenticated) {
    router.push("/")
  }
}
</script>

<template>
  <div class="auth-container">

    <div class="card auth-card">
      <h2>Connexion</h2>

      <input v-model="username" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Mot de passe" />

      <button @click="submit" :disabled="store.loading">
        Se connecter
      </button>

      <p v-if="store.error" class="error">{{ store.error }}</p>

      <router-link to="/register">
        Créer un compte
      </router-link>
    </div>

  </div>
</template>

<style scoped>
.auth-container {
  display: flex;
  height: 100vh;
  justify-content: center;
  align-items: center;
  background: #f4f6f9;
}

.auth-card {
  width: 350px;
  padding: 30px;
}

input {
  width: 100%;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ddd;
}

button {
  width: 100%;
  padding: 10px;
  background: #2563eb;
  color: white;
  border-radius: 8px;
}
</style>