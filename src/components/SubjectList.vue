<script setup>
import {ref, onMounted, computed} from "vue"
import { useRouter } from "vue-router"
import { useChapterStore } from "@/stores/ChapterStore.js"
const store = useChapterStore()
const selectedChapter = ref(null)
const router = useRouter()

function selectChapter(chapter) {
  router.push(`/chapter/${chapter}`)
}


onMounted(() => {
  store.getChapters()
})

</script>

<template>

    <div class="sidebar-header">
      <h2>📚 Chapitres</h2>
    </div>

    <div v-if="store.loading" class="loading">
      Chargement...
    </div>

    <div v-else class="sections">

      <div
        v-for="section in store.chapters"
        :key="section.name"
        class="section"
      >
        <h3 class="section-title">
          {{ section.name }}
        </h3>

        <div class="chapter-list">
          <button
            v-for="item in section.chapters"
            :key="item"
            @click="selectChapter(item)"
            :class="[
              'chapter-btn',
              selectedChapter === item ? 'active' : ''
            ]"
          >
            {{ item }}
          </button>
        </div>
      </div>

    </div>

</template>

<style>


/* Header */
.sidebar-header {
  margin-bottom: 20px;
}

.sidebar-header h2 {
  font-size: 18px;
}

/* Sections */
.section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 13px;
  color: #888;
  margin-bottom: 10px;
}

/* Liste */
.chapter-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* Boutons */
.chapter-btn {
  text-align: left;
  padding: 8px 12px;
  border-radius: 8px;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: all 0.2s ease;
}

/* Hover */
.chapter-btn:hover {
  background: #f3f4f6;
}

/* Active */
.chapter-btn.active {
  background: #4f46e5;
  color: white;
  font-weight: 500;
}

/* Loading */
.loading {
  text-align: center;
  color: #888;
}

/* 📱 Responsive (devient horizontal) */
@media (max-width: 260px) {

  .sections {
    display: flex;
    gap: 20px;
  }

  .section {
    min-width: 150px;
  }

  .chapter-list {
    flex-direction: row;
    flex-wrap: wrap;
  }
}
</style>