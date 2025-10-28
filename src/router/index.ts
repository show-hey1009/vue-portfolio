import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Works from '../pages/Works.vue'
import WorkDetail from '../pages/WorkDetail.vue'
import About from '../pages/About.vue'
import Contact from '../pages/Contact.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/works', component: Works },
    { path: '/works/:slug', component: WorkDetail },
    { path: '/about', component: About },
    { path: '/contact', component: Contact }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
