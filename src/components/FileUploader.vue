<script setup>
  import api from "../api/client"
  import { ref } from "vue"
  import {useExerciseStore} from "@/stores/exerciseStore";

  const store = useExerciseStore()

  const file = ref(null)
  const loading = ref(false)
  const dragActive = ref(false)
  const fileName = ref("")


  const handleDrop = (e) => {
    e.preventDefault()
    dragActive.value = false
    const droppedFile = e.dataTransfer.files[0]
    handleFile(droppedFile)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    dragActive.value = true
  }

  const handleDragLeave = (e) => {
    dragActive.value = false
  }

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0]
    handleFile(selectedFile)
  }

  function handleFile(selectedFile) {
    if (!selectedFile) return

    file.value = selectedFile
    fileName.value = selectedFile.name
  }

  function removeFile(){
    file.value = null
    fileName.value = ""
  }

  // UPLOAD
  async function uploadFile(){
    if (!file.value) return

    loading.value = true

    try {
      const formData = new FormData()
      formData.append("file", file.value)
      formData.append("file_type", "Image")
      formData.append("processing_status", "Processing")

      const resp = await api.post("stem/upload/document/", formData)
      await downloadExercise(resp.data.document_id)
    } catch (error) {
      console.error("Error upload :", error)
    } finally {
      loading.value = false
    }
  }

  // DOWNLOAD EXERCISE
  async function downloadExercise(id){
    try {
      const resp = await api.get("stem/exercises/", {
        params: {
          id: id
        }
      })
      const exercises = resp.data
      if (!exercises || exercises.length === 0) return


      store.setExercises(exercises)
      store.setActiveExercise()


    } catch (error) {
      console.log(error)

    }
  }

</script>

<template>

  <div class="upload-zone">
    <div
        class="drop-zone"
        :class="{ dragover: dragActive }"
        @click="$refs.fileInput.click()"
        @dragover="handleDragOver"
        @dragleave="handleDragLeave"
        @drop="handleDrop"
        id="dropZone"
    >
      <div class="upload-content">
        <div class="upload-icon">📂</div>
        <p><strong>Glisse ton fichier ici</strong></p>
        <p class="upload-sub">ou clique pour sélectionner</p>
      </div>

      <input
          type="file"
          id="fileInput"
          ref="fileInput"
          hidden
          @change="handleFileSelect"
      >
    </div>

    <!-- Preview -->
    <div v-if="file" class="file-preview hidden" id="filePreview">
      <span id="fileName">{{ fileName }}</span>
      <button class="remove-file" @click="removeFile">✖</button>
    </div>

    <!-- Upload Button -->
    <button
      v-if="file"
      class="validate-btn"
      @click="uploadFile"
      :disabled="loading"
    >
      {{ loading ? "Upload en cours..." : "Envoyer" }}
    </button>

    <!-- Spinner -->
    <div class="upload-spinner hidden" id="uploadSpinner"></div>
  </div>

</template>
