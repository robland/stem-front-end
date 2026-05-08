import { defineStore } from "pinia"

export const usePlayerStore = defineStore("player", {
  state: () => ({
    exercise: null,
    exercise_id: null,
    currentPartIndex: 0,
    currentStepIndex: 0,
    answers: [],
    validated: false,
    showResult: false,
  }),

  getters: {
    currentPart: (state) => state.exercise?.[state.currentPartIndex] || null,

    steps: (state) => state.exercise?.steps || [],

    currentStep: (state) => state.exercise?.steps[state.currentStepIndex] || null,

    correctAnswer: (state) => state.exercise?.steps[state.currentStepIndex]?.correct_answer,

    isLastStep: (state) => state.currentStepIndex === state.steps.length - 1,

    isLastPart: (state) => state.currentPartIndex === state.exercise.length - 1,


    progress: (state) => {
      if (!state.exercise) return 0

      const total = state.exercise?.steps.length || 0

      const done = state.currentStepIndex + 1

      return (done / total) * 100
    }
  },

  actions: {
    start(exercise) {

      if(!exercise){

      }
      this.exercise = exercise
      this.currentStepIndex = 0
      this.answers = []
      this.validated = false
      this.showResult = false
    },

    validate(answer) {
      this.answers.push(answer)
      this.validated = true
    },

    StateValidation(answer){
      this.answers.push(answer)

      if (this.validated){
          if (this.answers.length < 3){
            if(answer === this.correctAnswer){
              return 'correct'
            }
            else {
              // On attend qu'il clique sur réessayer
              return 'wrong'
            }
          }
          else {
            return 'essai-depassé'
          }
      }
      else {
        return false
      }

    },

    next() {
      if (!this.isLastStep) {
        this.currentStepIndex++
        this.validated = false
        return
      }

      if (!this.isLastPart) {
        this.currentStepIndex = 0
        this.validated = false
        return
      }

      this.showResult = true
    },

    reset(){
      this.answers = []
      this.validated = false
    }
  }
})