<script setup>
import { ref, computed } from "vue"
import { useExerciseStore } from "@/stores/exerciseStore.js"

const store = useExerciseStore()

const selected = ref(null)

// données
const step = computed(() => store.currentStep)
const correct = computed(() => store.correctAnswer)

// validation
function validate() {
  if (selected.value === null) return
  store.validate(selected.value)
}

// next
function next() {
  selected.value = null
  store.next()
}

// état
const isCorrect = computed(() => {
  if (!store.validated) return null
  return selected.value === correct.value
})
</script>

<template>
  <div class="card" v-if="step && !store.showResult">

    <!-- Progress -->
    <div class="progress-bar">
      <div
        class="progress-fill"
        :style="{ width: store.progress + '%' }"
      ></div>
    </div>

    <h3>{{ step.question }}</h3>
    <p class="objective">{{ step.objective }}</p>

    <!-- Choices -->
    <div class="choices">
      <button
        v-for="(choice, i) in step.choices"
        :key="i"
        @click="selected = i"
        :class="[
          'choice',
          selected === i ? 'selected' : '',
          store.validated && i === correct ? 'correct' : '',
          store.validated &&
          selected === i &&
          i !== correct ? 'wrong' : ''
        ]"
      >
        {{ choice }}
      </button>
    </div>

    <!-- ACTION BUTTON -->
    <div class="actions">

      <!-- Validate -->
      <button
        v-if="!store.validated"
        @click="validate"
        :disabled="selected === null"
        class="validate-btn"
      >
        Valider
      </button>

      <!-- Feedback -->
      <div v-else class="feedback">
        <p v-if="isCorrect" class="success">
          ✅ Bonne réponse !
        </p>
        <p v-else class="error">
          ❌ Mauvaise réponse
        </p>

        <p class="explanation">
          {{ step.explanation }}
        </p>

        <button @click="next" class="next-btn">
          Continuer →
        </button>
      </div>

    </div>
  </div>

  <!-- RESULT SCREEN -->
  <div v-else class="card result">
    <h2>🎉 Terminé !</h2>

    <p>
      Score : {{ store.score }} / {{ store.steps.length }}
    </p>

    <button @click="store.reset()" class="restart-btn">
      Recommencer
    </button>
  </div>
</template>
<style>
  .card {
  max-width: 600px;
  margin: auto;
  text-align: center;
}

.progress-bar {
  height: 8px;
  background: #eee;
  border-radius: 10px;
  margin-bottom: 20px;
}

.progress-fill {
  height: 100%;
  background: #58cc02;
  transition: width 0.3s;
}

.choices {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.choice {
  padding: 12px;
  border-radius: 10px;
  border: 2px solid #ddd;
  background: white;
  cursor: pointer;
  transition: 0.2s;
}

.choice.selected {
  border-color: #4f46e5;
}

.choice.correct {
  background: #dcfce7;
  border-color: #22c55e;
}

.choice.wrong {
  background: #fee2e2;
  border-color: #ef4444;
}

.feedback {
  margin-top: 15px;
}

.success {
  color: #22c55e;
}

.error {
  color: #ef4444;
}
</style>