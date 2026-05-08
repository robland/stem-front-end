import { defineStore } from "pinia"
import api from "@/api/client"

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    token: null,
    loading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (s) => !!s.token
  },

  actions: {
    async login(credentials) {
      this.loading = true
      this.error = null

      try {
        const { data } = await api.post("/auth/login/", credentials)

        this.token = data.access


      } catch (err) {
        this.error = "Identifiants invalides"
      } finally {
        this.loading = false
      }
    },

    async refresh() {
      try {
        const { data } = await api.post("/auth/refresh/")

        this.token = data.access
        return true

      } catch {
        this.logout()
        return false
      }
    },

    async register(payload) {
      this.loading = true
      try {
        await api.post("/auth/register/", payload)
      } catch (err) {
        this.error = "Erreur inscription"
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.token = null
      this.user = null
    }
  }
})