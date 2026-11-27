import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    // Public site (navbar + footer)
    {
      path: '/',
      name: 'landing',
      component: () => import('@/views/public/LandingView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/cursos',
      name: 'catalog',
      component: () => import('@/views/public/CatalogView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/categoria/:slug',
      name: 'category',
      component: () => import('@/views/public/CategoryView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/busca',
      name: 'search',
      component: () => import('@/views/public/SearchView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/curso/:slug',
      name: 'course',
      component: () => import('@/views/public/CourseView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/sobre',
      name: 'about',
      component: () => import('@/views/public/AboutView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/contato',
      name: 'contact',
      component: () => import('@/views/public/ContactView.vue'),
      meta: { layout: 'public' },
    },

    // Auth (blank layout)
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/public/LoginView.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/registro',
      name: 'register',
      component: () => import('@/views/public/RegisterView.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/esqueci-senha',
      name: 'forgot-password',
      component: () => import('@/views/public/ForgotPasswordView.vue'),
      meta: { layout: 'blank' },
    },

    // Student app (guarded, sidebar + topbar)
    {
      path: '/app',
      name: 'dashboard',
      component: () => import('@/views/app/DashboardView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/meus-cursos',
      name: 'my-courses',
      component: () => import('@/views/app/MyCoursesView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/curso/:slug/aula/:id',
      name: 'lesson-player',
      component: () => import('@/views/app/LessonPlayerView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/quiz/:id',
      name: 'quiz',
      component: () => import('@/views/app/QuizView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/certificados',
      name: 'certificates',
      component: () => import('@/views/app/CertificatesView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/perfil',
      name: 'profile',
      component: () => import('@/views/app/ProfileView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },

    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/app/NotFoundView.vue'),
      meta: { layout: 'blank' },
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
