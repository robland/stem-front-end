import {defineStore} from "pinia"
import {computed, ref} from "vue"
import api from "../api/client.js"


export const useAllExerciseStore = defineStore("all-exercises", () => {
    const exercises = ref([])
    const exercise = ref(null)
    const exerciseMap = ref(new Map())

    const loading = ref(false)
    const loaded = ref(false)
    const error = ref(null)

    async function getExercises(force = false){

        if (loaded.value && !force) return

        loading.value = true
        error.value = null

        try {
            const resp = await api.get("stem/exercises/")
            exercises.value = resp.data

            exerciseMap.value = new Map(
                resp.data.map(e => [e.id, e])
            )
            loaded.value = true
        } catch (error) {
            console.error("Exercise: error", error)
            error.value = error

        }
        finally {
            loading.value = false
        }
    }

    function selectExercise(targetId){
        loading.value = true
        error.value = null
        const ex = null
        try {
            exercise.value = exerciseMap.value.get(targetId)

        }
        catch (error) {
            console.error("Exercise selection error!", error)
            error.value = error
        }
        finally {
            loading.value = false
        }

    }

    function clearSelection (){
        exercise.value = null
    }

    function getByChapter(chapterName){
        return exercises.value.filter(
            e => e.chapter.name === chapterName
        )
    }
    return {exercise, exercises, getExercises, selectExercise}
})
