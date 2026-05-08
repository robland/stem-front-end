<script setup>
  import { ref, onMounted } from "vue"
  import { useRoute } from "vue-router"
  import { useAllExerciseStore } from "@/stores/lastExercise"
  import QCMCurrent from "@/components/QCMCurrent.vue";
  import QCMQuestion from "@/components/QCMQuestion.vue";
  import {useExerciseStore} from "@/stores/exerciseStore.js";

  const route = useRoute()
  const store = useAllExerciseStore()

  const step = ref("statement")
  const exercise = ref(null)
  const qcmStore = useExerciseStore()

  onMounted(async () => {
    const id = route.params.id
    // charger les exercices si pas encore faits
    await store.getExercises()
    store.selectExercise(id)
    exercise.value = store.exercise

    console.log(exercise.value.raw_text)

    // qcmStore.start(exercise.raw_text)

  })
</script>

<template>
  <div class="card" v-if="exercise">

    <div v-if="step === 'statement'">
      <h2>{{ exercise.title }}</h2>

      <div class="exercise-statement">
        {{ exercise.statement }}
      </div>

      <button @click="step = 'qcm'" class="validate-btn">
        Commencer
      </button>
    </div>

    <div v-else>
      <QCMQuestion :exercise="exercise" />
    </div>

  </div>
</template>