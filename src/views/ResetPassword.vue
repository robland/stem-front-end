<script setup>
import { ref } from "vue"
import { useRoute } from "vue-router"
import api from "@/api/client"

const route = useRoute()

const password = ref("")
const success = ref(false)

async function submit() {
  await api.post("/auth/password-reset-confirm/", {
    token: route.query.token,
    password: password.value
  })

  success.value = true
}
</script>

<template>
  <div class="card">
    <h2>Nouveau mot de passe</h2>

    <input v-model="password" type="password" />

    <button @click="submit">Valider</button>

    <p v-if="success">Mot de passe modifié</p>
  </div>
</template>