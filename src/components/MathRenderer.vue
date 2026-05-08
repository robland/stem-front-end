<script setup>
import { ref, watch, nextTick, onMounted } from "vue"

const props = defineProps({
  content: String
})

const el = ref(null)

async function renderMath() {
  if (!el.value) return

  try {
    // 🔥 attente sécurité
    await window.MathJax?.startup?.promise

    if (window.MathJax?.typesetPromise) {
      await window.MathJax.typesetPromise([el.value])
    }

  } catch (err) {
    console.error("MathJax render error:", err)
  }
}

onMounted(async () => {
  await nextTick()
  renderMath()
})

watch(() => props.content, async () => {
  await nextTick()
  renderMath()
})
</script>

<template>
  <div ref="el" v-html="content" class="math-renderer"></div>
</template>