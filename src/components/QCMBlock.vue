<script setup>
import { ref, computed } from "vue"
import { usePlayerStore } from "@/stores/playerStore"
import MathRenderer from "@/components/MathRenderer.vue";

const store = usePlayerStore()
const selected = ref(null)
const step = computed(() => store.currentStep)
const numberStroke = ref(3)
const count = computed(() => store.answers.length)

const isLastAnswerCorrect = computed(() => count > 0 ? store.answers[count-1] === store.correctAnswer : false)
const hasStroke = computed(() => (count.value < numberStroke.value))

function validate() {
  if (selected.value === null) return
  store.validate(selected.value)
}

function getAnswer(idx){
  console.log(count.value)
  console.log(numberStroke.value)
  store.validated = false
  selected.value = idx
  console.log(store.validated)

}
function next() {
  selected.value = null
  store.next()
}

function reset() {
  selected.value = null
  store.reset()
}

const StateValidation = computed(() => {
  if(store.validated){
    if(hasStroke){
        if("good" === "good"){

          // On affiche le bouton nextStep
          return "correct"
        }
        else {
          // On incrément hasStroke
          // validated = false
          // On active le bouton showAnswer
        }
    }
    else {
    // ********* Tâche réalisée ***************
    // StateButtonAnswer = True
    // StateValidated = False
    //
    // ****************************************
    store.validated.value = false
    }
  }
  else {

  }
})
</script>

<template>
  <div v-if="step">

    <h3><MathRenderer :content="step.question" /></h3>

    <!-- CHOICES -->
    <div class="choices">
      <button
        v-for="(c,i) in step.choices"
        :key="i"
        @click="getAnswer(i)"
        :class="[
          'choice',
          selected === i  && 'selected',
          selected === i && store.StateValidation(i) && store.validated
          // store.validated && selected === i && i === store.correctAnswer && hasStroke  && 'correct',
          // store.validated && selected === i && i !== store.correctAnswer && hasStroke && 'wrong',
          // store.validated && selected === i && i !== store.correctAnswer && hasStroke && 'wrong-with-correct',

        ]"
      >
        <MathRenderer :content="c" />
      </button>
    </div>

    <!-- FOOTER -->
    <div class="footer">

      <!-- VALIDATE -->
      <button
        v-if="!selected && hasStroke"
        @click="validate"
        :disabled="false"
        class="btn primary"
      >
        Vérifier
      </button>
      <button
        v-else-if="hasStroke && store.validated"
        @click="reset"
        :disabled="selected !== null"
        class="btn primary"
      >
        Afficher la réponse
      </button>

      <!-- FEEDBACK -->
      <div v-else class="feedback">

        <div
          :class="isLastAnswerCorrect ? 'good' : 'bad'"
        >
          <h2>{{ isLastAnswerCorrect ? 'Correct 🎉' : 'Incorrect ❌' }}</h2>
        </div>
        <MathRenderer :content="step.explanation"/>
      <div style="display: flex; flex-direction: row; padding: 20px">
        <button @click="reset" class="btn reset">
          Recommencer ⟲
        </button>
        <button @click="next" class="btn next">
          Continuer →
        </button>

        <button @click="next" class="btn next">
          Suivant →
        </button>
      </div>

      </div>

    </div>

  </div>
</template>

<style scoped>

/* CHOICES */
.choices {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.choice {
  padding: 14px;
  border-radius: 12px;
  border: 2px solid #eee;
  cursor: pointer;
  transition: 0.2s;
}

.choice:hover {
  background: #f9fafb;
}

.selected {
  border-color: #6366f1;
}

.correct {
  background: #dcfce7;
  border-color: #22c55e;
}

.wrong {
  background: #fee2e2;
  border-color: #ef4444;
}

/* FOOTER */
.footer {
  margin-top: 20px;
}

/* BUTTONS */
.btn {
  padding: 12px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-size: 20px;
}

.primary {
  background: #6366f1;
  color: white;
}

.next {
  background: #22c55e;
  color: white;
}

.reset {
  background: #6366f1;
  color: white;
}

/* FEEDBACK */
.good {
  color: #16a34a;
  font-weight: bold;
}

.bad {
  color: #dc2626;
  font-weight: bold;
}
</style>