import { createRouter, createWebHistory } from 'vue-router'
import Accueil from '@/views/Accueil.vue'
import Concerts from '@/views/Concerts.vue'
import ConcertEditView from '@/views/ConcertEditView.vue'
import AboutView from '@/views/AboutView.vue'
import Artistes from '@/views/Artistes.vue'
import ArtisteEditView from '@/views/ArtisteEditView.vue'

const routes = [
  { path: '/accueil', name: 'Accueil', component: Accueil },
  { path: '/concerts', name: 'Concerts', component: Concerts },
  { path: '/concert/edit/:id', name: 'Edition des concerts', component: ConcertEditView },
  { path: '/artistes', name: 'Artistes', component: Artistes },
  { path: '/artistes/edit/:id', name: 'Edition des artistes', component: ArtisteEditView },
  { path: '/about', name: 'A propos', component: AboutView },
  { path: '/', redirect: '/accueil' },
  {
    path: '/form-concert',
    name: 'FormConcert',
    component: () => import('@/components/FormConcert.vue')
  },
  {
    path: '/concerts/modifier/:id',
    name: 'ModifierConcert',
    component: () => import('@/components/FormConcert.vue'),
    props: true
  },
  {
    path: '/artistes/modifier/:id',
    name: 'ModifierArtiste',
    component: () => import('@/components/FormArtiste.vue'),
    props: true
  },
  {
    path: '/form-artiste',
    name: 'FormArtiste',
    component: () => import('@/components/FormArtiste.vue')
  },

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
