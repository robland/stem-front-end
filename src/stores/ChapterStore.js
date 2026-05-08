import { defineStore } from "pinia"
import {computed, ref} from "vue";
import api from "../api/client"

export const useChapterStore = defineStore("chapter", () => {
    const chapters = ref([]);
    const loading = ref(false);
    const error = ref(null);


    async function getChapters() {
        loading.value = true
        error.value = null;

        try {
            const resp = await api.get("stem/subjects/")
            chapters.value = resp.data;
        } catch (error) {
            console.error("Data error", error);
            error.value = error;
        }
        finally {
            loading.value = false;
        }


    }

    return {chapters,  loading, error, getChapters}

})