import { createRouter, createWebHistory } from "vue-router"
import {useAuthStore} from "@/stores/authStore.js";

import LoginView from "@/views/LoginPage.vue"
import RegisterView from "@/views/RegisterPage.vue"
import HomeView from "@/views/HomeView.vue"
import PlayerView from "@/views/PlayerView.vue"

/*
const routes = [
  { path: "/", component: HomeView },
  { path: "/player", component: PlayerView }
]
*/

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: HomeView, meta: {auth: true}},
    { path: "/player", component: PlayerView, meta: {auth: true}},
    { path: "/login", component: LoginView },
    { path: "/register", component: RegisterView },
  ]
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  console.warn(auth.token)
  if (to.meta.auth && !auth.isAuthenticated){
    return "/login"
  }
})

export default router;