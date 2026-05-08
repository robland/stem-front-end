<script setup>
  import { ref, computed, watch } from "vue"
  import { useExerciseStore } from "@/stores/exerciseStore.js"
  import MathExpression from "@/components/MathExpression.vue";

  const store = useExerciseStore()

  // 🔥 Toujours utiliser computed pour rester réactif
  const step = computed(() => store.currentStep)
  const answer = computed(() => store.currentCorrectAnswer)
  const choices = computed(() => step.value?.choices || [])

  const selectedAnswer = ref(null)
  const validated = ref(false)


  // Reset quand on change de question
  watch(() => store.currentStepIndex, () => {
    selectedAnswer.value = null
    validated.value = false
  })

  function validate() {
    if (selectedAnswer.value === null) return
    validated.value = true
    store.saveChoice(selectedAnswer.value)
  }

  function next() {
    store.nextStep()
  }

  const isCorrect = computed(() => {
    if (!validated.value) return false
    return selectedAnswer.value === store.correct_answer
  })
</script>

<template>
  <div v-if="step" class="card">

    <h3>{{ step.step_number }}. {{ step.question }}</h3>

    <p class="question-text">
      {{ step.objective }}

    </p>
    <p class="question-text">
      {{ store.correct_answer }}

    </p>

    <form class="qcm">
      <label
        v-for="(choice, index) in choices"
        :key=" index "
        :class="{
          correct: validated && index === store.correct_answer,
          wrong:
            validated &&
            index === selectedAnswer &&
            index !== store.correct_answer
        }"
      >
        <input
          type="radio"
          :value="index"
          v-model="selectedAnswer"
          :disabled="validated"
        />
        <MathExpression
          :content="choice"/>
      </label>
    </form>

    <button
      class="validate-btn"
      @click="validate"
      :disabled="validated || selectedAnswer === null"
    >
      Valider
    </button>

    <button
      v-if="validated"
      class="next-btn"
      @click="next"
    >
      Question suivante
    </button>

  </div>
</template>
