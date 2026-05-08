<script setup>
import { computed } from "vue"

const props = defineProps({
  page: Number,
  totalPages: Number
})

const emit = defineEmits(["update:page"])

function goTo(p) {
  if (p >= 1 && p <= props.totalPages) {
    emit("update:page", p)
  }
}

// 🔥 pages dynamiques (max 5 visibles)
const pages = computed(() => {
  const total = props.totalPages
  const current = props.page

  let start = Math.max(1, current - 2)
  let end = Math.min(total, start + 4)

  if (end - start < 4) {
    start = Math.max(1, end - 4)
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
})
</script>

<template>
  <div class="pagination">

    <button @click="goTo(page - 1)" :disabled="page === 1">
      ←
    </button>

    <button
      v-for="p in pages"
      :key="p"
      @click="goTo(p)"
      :class="{ active: p === page }"
    >
      {{ p }}
    </button>

    <button @click="goTo(page + 1)" :disabled="page === totalPages">
      →
    </button>

  </div>
</template>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-top: 20px;
}

button {
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
}

button.active {
  background: #2563eb;
  color: white;
  border-color: #2563eb;
}

button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>