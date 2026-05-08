<script setup>
  import { ref } from "vue"
  import FileUploader from "@/components/FileUploader.vue"
  import SubjectList from "@/components/SubjectList.vue";

  const isSidebarOpen = ref(false)

  function toggleMenu() {
    isSidebarOpen.value = !isSidebarOpen.value
  }

  function closeMenu() {
    isSidebarOpen.value = false
  }
</script>

<template>
  <!-- Bouton menu mobile -->
  <button
    class="menu-toggle"
    @click="toggleMenu"
  >
    ☰
  </button>

  <!-- Overlay -->
  <div
    class="overlay"
    :class="{ active: isSidebarOpen }"
    @click="closeMenu"
  ></div>

  <div class="layout">

    <!-- Sidebar -->
    <aside
      class="sidebar"
      :class="{ active: isSidebarOpen }"
    >
      <div class="logo">📘 MathLearn</div>

      <FileUploader />
      <SubjectList />
    </aside>

    <!-- Contenu principal -->
    <!-- main class="content">
      <slot />
    </main-->

  </div>
</template>
<style>
  .sidebar {
    background: #ffffff;
    padding: 20px;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.05);
    height: fit-content;
  }

  @media (max-width: 260px) {
    .sidebar {
      display: flex;
      overflow-x: auto;
      gap: 10px;
    }
  }
</style>
