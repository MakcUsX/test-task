import { createRouter, createWebHashHistory } from 'vue-router'

import TextTaskView from '../views/TextTaskView.vue'
import FormTaskView from '../views/FormTaskView.vue'
import ButtonsTaskView from '../views/ButtonsTaskView.vue'
import SchemeTaskView from '../views/SchemeTaskView.vue'
import SliderTaskView from '../views/SliderTaskView.vue'
import BlackPageTaskView from '../views/BlackPageTaskView.vue'
import BeautyTaskView from '../views/BeautyTaskView.vue'
import OnOffTaskView from '../views/OnOffTaskView.vue'

const routes = [
  { path: '/', redirect: '/text' },
  { path: '/text', name: 'text', component: TextTaskView },
  { path: '/form', name: 'form', component: FormTaskView },
  { path: '/buttons', name: 'buttons', component: ButtonsTaskView },
  { path: '/scheme', name: 'scheme', component: SchemeTaskView },
  { path: '/slider', name: 'slider', component: SliderTaskView },
  { path: '/black-page', name: 'blackPage', component: BlackPageTaskView },
  { path: '/beauty', name: 'beauty', component: BeautyTaskView },
  { path: '/onoff', name: 'onoff', component: OnOffTaskView },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
