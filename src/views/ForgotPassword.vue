<script setup>
import { ref } from "vue"
import api from "@/api/client"

const email = ref("")
const sent = ref(false)

async function submit() {
  await api.post("/auth/password-reset/", { email: email.value })
  sent.value = true
}
</script>

<template>
  <div class="card">
    <h2>Mot de passe oublié</h2>

    <input v-model="email" placeholder="Email" />
    <button @click="submit">Envoyer</button>

    <p v-if="sent">Email envoyé</p>
  </div>
</template>