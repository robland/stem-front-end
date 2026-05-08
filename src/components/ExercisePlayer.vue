<script setup>
import { computed } from "vue"
import { usePlayerStore } from "@/stores/playerStore"
import QCMBlock from "./QCMBlock.vue"
import ResultScreen from "./ResultScreen.vue"
import MathRenderer from "@/components/MathRenderer.vue";
import ExerciseHint from "@/components/ExerciseHint.vue";

const store = usePlayerStore()

// const part = computed(() => store.currentPart)

const stepIndex = computed(() => store.currentStepIndex + 1)
const totalSteps = computed(() => store.steps.length)

</script>

<template>
  <div class="player-container">

    <!-- 🔝 HEADER STICKY -->
    <div class="player-header" v-if="!store.showResult">

      <div class="progress-info">
        <span>Étape {{ stepIndex }} / {{ totalSteps }}</span>
        <span>{{ Math.round(store.progress) }}%</span>
      </div>

      <div class="progress-bar">
        <div
          class="progress-fill"
          :style="{ width: store.progress + '%' }"
        ></div>
      </div>

    </div>

    <!-- 🎯 MAIN CONTENT -->
    <div v-if="!store.showResult" class="player-content">

      <!-- 📄 STATEMENT CARD -->
      <div class="statement-card">
        <div class="statement-label">📘 Énoncé</div>
        <MathRenderer :content="store.exercise.statement"/>
      </div>
      <ExerciseHint :part="store.exercise" />
      <!-- ⚡ QCM -->
      <QCMBlock />

    </div>

    <!-- 🎉 RESULT -->
    <ResultScreen v-else />

  </div>
</template>

<style scoped>

/* ===== GLOBAL LAYOUT ===== */
.player-container {
  max-width: 800px;
  margin: auto;
  padding: 20px;
}

/* ===== HEADER ===== */
.player-header {
  position: sticky;
  top: 0;
  background: white;
  padding: 15px 0;
  z-index: 10;
}

/* Progress info */
.progress-info {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 6px;
}

/* Progress bar */
.progress-bar {
  height: 8px;
  background: #e5e7eb;
  border-radius: 10px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #6366f1, #22c55e);
  transition: width 0.3s ease;
}

/* ===== CONTENT ===== */
.player-content {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ===== STATEMENT CARD ===== */
.statement-card {
  background: white;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
  border-left: 4px solid #6366f1;
  animation: fadeIn 0.4s ease;
}

.statement-label {
  font-size: 12px;
  color: #6366f1;
  margin-bottom: 10px;
  font-weight: 600;
  text-transform: uppercase;
}

.statement {
  font-size: 15px;
  color: #374151;
  line-height: 1.6;
}

/* ===== ANIMATION ===== */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ===== MOBILE ===== */
@media (max-width: 768px) {
  .player-container {
    padding: 15px;
  }
}

</style>