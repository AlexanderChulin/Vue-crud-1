import Posts from '@/components/Posts.vue'
import PostsAdd from '@/components/PostsAdd.vue'
import PostsEdit from '@/components/PostsEdit.vue'
import PostsView from '@/components/PostsView.vue'
import Home from '@/pages/Home.vue'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/posts', name: 'posts', component: Posts },
  { path: '/posts/add', name: 'postsAdd', component: PostsAdd },
  { path: '/posts/:id', name: 'postsView', component: PostsView },
  { path: '/posts/edit/:id', name: 'postsEdit', component: PostsEdit },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router