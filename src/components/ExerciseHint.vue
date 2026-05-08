<script setup>
import { ref } from "vue"
import MathRenderer from "@/components/MathRenderer.vue"

const props = defineProps({
  part: Object // ton bloc LLM
})

const isOpen = ref(false)

function toggle() {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <div class="hint">

    <!-- Bouton -->
    <button class="hint-btn" @click="toggle">
      🧠 {{ isOpen ? "Masquer l’aide" : "Un peu d’aide" }}
    </button>

    <!-- Contenu -->
    <transition name="slide">
      <div v-if="isOpen" class="hint-content">

        <!-- Intuition -->
        <div class="hint-block" v-if="part?.intuition">
          <h4>💡 Intuition</h4>
          <p>{{ part.intuition.mental_image }}</p>
          <p class="example">{{ part.intuition.simple_example }}</p>
        </div>

        <!-- Formules -->
        <div class="hint-block" v-if="part?.formula_recall?.length">
          <h4>📐 Rappel de formules</h4>

          <div
            v-for="(f, i) in part.formula_recall"
            :key="i"
            class="formula"
          >
            <MathRenderer :content="f.formula_latex" />
            <MathRenderer :content="f.explanation_simple" />
          </div>

        </div>

      </div>
    </transition>

  </div>
</template>

<style scoped>
.hint {
  margin: 20px 0;
}

/* bouton */
.hint-btn {
  background: #eef2ff;
  border: none;
  padding: 10px 14px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 500;
}

/* contenu */
.hint-content {
  margin-top: 12px;
  padding: 15px;
  border-radius: 12px;
  background: #f9fafb;
  border-left: 4px solid #2563eb;
}

.hint-block {
  margin-bottom: 15px;
}

.example {
  color: #6b7280;
  font-size: 14px;
}

/* formule */
.formula {
  margin-bottom: 10px;
}

/* animation */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.25s ease;
}

.slide-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>