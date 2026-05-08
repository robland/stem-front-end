<script setup>
import { usePlayerStore } from "@/stores/playerStore"

const store = usePlayerStore()
</script>

<template>
  <div>
    <h2>🎉 Terminé</h2>

    <p>
      {{ store.answers.length }} réponses
    </p>

    <button @click="store.start(store.exercise)">
      Recommencer
    </button>
  </div>
</template>