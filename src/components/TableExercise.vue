<script setup>
import {ref, computed, watch} from "vue"
import { usePlayerStore } from "@/stores/playerStore"
import { useRouter } from "vue-router"
import { useAllExerciseStore } from "@/stores/lastExercise"
import BasePagination from "@/components/BasePagination.vue";

const player = usePlayerStore()
const router = useRouter()
const store = useAllExerciseStore()

// =====================
// 🔍 STATE UI
// =====================
const search = ref("")
const selectedStatus = ref("all")
const selectedSubject = ref("all")

const sortKey = ref("title")
const sortAsc = ref(true)
const perPage = ref(3)
const page = ref(1)


// =====================
// 🧠 DATA
// =====================
const subjects = computed(() => {
  store.getExercises()
  const set = new Set(
    store.exercises.map(e => e.chapter.subject.name)
  )
  return ["all", ...set]
})


// =====================
// 🔎 FILTER + SEARCH
// =====================
const filtered = computed(() => {
  return store.exercises
    .filter(e => {
      const matchesSearch =
        e.title.toLowerCase().includes(search.value.toLowerCase())

      const matchesStatus =
        selectedStatus.value === "all" ||
        e.solved?.state === selectedStatus.value

      const matchesSubject =
        selectedSubject.value === "all" ||
        e.chapter.subject.name === selectedSubject.value

      return matchesSearch && matchesStatus && matchesSubject
    })
})

// =====================
// 🔀 SORT
// =====================
const sorted = computed(() => {
  return [...filtered.value].sort((a, b) => {
    let A, B

    switch (sortKey.value) {
      case "subject":
        A = a.chapter.subject.name
        B = b.chapter.subject.name
        break
      case "chapter":
        A = a.chapter.name
        B = b.chapter.name
        break
      case "score":
        A = a.solved?.score || 0
        B = b.solved?.score || 0
        break
      default:
        A = a.title
        B = b.title
    }

    if (A < B) return sortAsc.value ? -1 : 1
    if (A > B) return sortAsc.value ? 1 : -1
    return 0
  })
})

const paginatedExercises = computed(() => {
  const start = (page.value - 1) * perPage.value
  return sorted.value.slice(start, start + perPage.value)
})
const totalPages = computed(() => {
  return Math.ceil(sorted.value.length / perPage.value)
})

// éviter page invalide
watch(totalPages, () => {
  if (page.value > totalPages.value) {
    page.value = totalPages.value || 1
  }
})

// reset page quand on recherche
watch(search, () => {
  page.value = 1
})

// =====================
// 🖱️ ACTIONS
// =====================
function sortBy(key) {
  if (sortKey.value === key) {
    sortAsc.value = !sortAsc.value
  } else {
    sortKey.value = key
    sortAsc.value = true
  }
}

function openExercise(ex) {
  player.start(ex.raw_text)
  router.push("/player")
}
</script>

<template>
  <div class="card">

    <!-- 🔝 HEADER -->
    <div class="toolbar">
      <h2>📚 Exercices</h2>

      <div class="controls">

        <!-- 🔍 SEARCH -->
        <input
          v-model="search"
          placeholder="Rechercher un exercice..."
          class="search"
        />

        <!-- 🎯 FILTER STATUS -->
        <select v-model="selectedStatus">
          <option value="all">Tous</option>
          <option value="completed">Terminé</option>
          <option value="in_progress">En cours</option>
        </select>

        <!-- 📚 FILTER SUBJECT -->
        <select v-model="selectedSubject">
          <option v-for="s in subjects" :key="s" :value="s">
            {{ s }}
          </option>
        </select>

      </div>
    </div>

    <!-- 📊 TABLE -->
    <div class="table-container">
      <table class="modern-table">

        <thead>
          <tr>
            <th @click="sortBy('subject')">Discipline ⬍</th>
            <th @click="sortBy('chapter')">Chapitre ⬍</th>
            <th @click="sortBy('title')">Titre ⬍</th>
            <th>Statut</th>
            <th @click="sortBy('score')">Score ⬍</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="ex in paginatedExercises"
            :key="ex.id"
            @click="openExercise(ex)"
            class="row"
          >

            <td>
              <span class="badge subject">
                {{ ex.chapter.subject.name }}
              </span>
            </td>

            <td>{{ ex.chapter.name }}</td>

            <td class="title">{{ ex.title }}</td>

            <td>
              <span
                class="badge"
                :class="{
                  success: ex.solved?.state === 'completed',
                  pending: ex.solved?.state === 'in_progress',
                  neutral: !ex.solved
                }"
              >
                {{
                  ex.solved?.state === 'completed'
                    ? '✔ Terminé'
                    : ex.solved?.state === 'in_progress'
                    ? '⏳ En cours'
                    : '🆕 Nouveau'
                }}
              </span>
            </td>

            <td>
              <div class="score">
                <div
                  class="bar"
                  :style="{ width: (ex.solved?.score || 0) + '%' }"
                ></div>
              </div>
            </td>

          </tr>
        </tbody>

      </table>
      <BasePagination
          :page="page"
          :totalPages="totalPages"
          @update:page="page = $event"
        />
    </div>

  </div>
</template>

<style scoped>
.card {
  background: white;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}

/* HEADER */
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.controls {
  display: flex;
  gap: 10px;
}

.search {
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
}

/* TABLE */
.table-container {
  overflow-x: auto;
}

.modern-table {
  width: 100%;
  border-collapse: collapse;
}

.modern-table th {
  cursor: pointer;
  text-align: left;
  padding: 12px;
  font-size: 12px;
  color: #6b7280;
  text-transform: uppercase;
}

.modern-table td {
  padding: 14px 12px;
  border-top: 1px solid #f1f1f1;
}

/* ROW */
.row {
  transition: all 0.2s ease;
}

.row:hover {
  background: #f9fafb;
  transform: scale(1.01);
}

/* BADGES */
.badge {
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 12px;
}

.subject {
  background: #eef2ff;
  color: #4f46e5;
}

.success {
  background: #dcfce7;
  color: #16a34a;
}

.pending {
  background: #fef3c7;
  color: #d97706;
}

.neutral {
  background: #e5e7eb;
}

/* SCORE */
.score {
  height: 6px;
  background: #eee;
  border-radius: 10px;
}

.bar {
  height: 100%;
  background: linear-gradient(90deg, #6366f1, #22c55e);
  border-radius: 10px;
}

/* MOBILE */
@media (max-width: 768px) {
  .controls {
    flex-direction: column;
  }

  .modern-table th:nth-child(1),
  .modern-table td:nth-child(1) {
    display: none;
  }
}
</style>