<script setup>
import { ref } from "vue"
import { useAuthStore } from "@/stores/authStore"
import { useRouter } from "vue-router"

const store = useAuthStore()
const router = useRouter()

const email = ref("")
const password = ref("")

async function submit() {
  await store.register({ email: email.value, password: password.value })
  router.push("/login")
}
</script>

<template>
  <div class="auth-container">
    <div class="card auth-card">
      <h2>Inscription</h2>

      <input v-model="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Mot de passe" />

      <button @click="submit">Créer un compte</button>

      <router-link to="/login">
        Déjà inscrit ?
      </router-link>
    </div>
  </div>
</template>