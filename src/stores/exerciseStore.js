import { defineStore } from "pinia"

export const useExerciseStore = defineStore("exerciseQCM", {
  state: () => ({
    steps: [],
    currentStepIndex: 0,
    answers: [],
    validated: false,
    showResult: false
  }),

  // ======================
  // 🧠 GETTERS
  // ======================
  getters: {
    currentStep(state) {
      return state.steps[state.currentStepIndex] || null
    },

    correctAnswer(state) {
      return state.currentStep?.correct_answer ?? null
    },

    isLastStep(state) {
      return state.currentStepIndex === state.steps.length - 1
    },

    progress(state) {
      if (!state.steps.length) return 0
      return ((state.currentStepIndex) / state.steps.length) * 100
    },

    score(state) {
      return state.answers.filter(
        (a, i) => a === state.steps[i]?.correct_answer
      ).length
    }
  },

  // ======================
  // ⚡ ACTIONS
  // ======================
  actions: {

    start(steps) {
      this.steps = steps
      this.currentStepIndex = 0
      this.answers = []
      this.validated = false
      this.showResult = false
    },

    validate(answerIndex) {
      if (this.validated) return

      this.answers[this.currentStepIndex] = answerIndex
      this.validated = true
    },

    next() {
      if (!this.isLastStep) {
        this.currentStepIndex++
        this.validated = false
      } else {
        this.showResult = true
      }
    },

    reset() {
      this.currentStepIndex = 0
      this.answers = []
      this.validated = false
      this.showResult = false
    }
  }
})