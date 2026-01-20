import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Register from '@/views/auth/register.vue'
import Login from '@/views/auth/login.vue'
import Dashboard from '@/views/auth/Dashboard.vue'
import { useAuthStore } from '@/store/auth'
import PostIndex from '@/views/posts/PostIndex.vue'
import PostCreate from '@/views/posts/PostCreate.vue'
import PostView from '@/views/posts/PostView.vue'
import PostEdit from '@/views/posts/PostEdit.vue'
import ProductIndex from '@/views/products/ProductIndex.vue'
import ProductCreate from '@/views/products/ProductCreate.vue'
import ProductView from '@/views/products/ProductView.vue'
import ProductEdit from '@/views/products/ProductEdit.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/register',
      name: 'register',
      component: Register,
      meta: {requiresGuest: true}
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
      meta: {requiresGuest: true},
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: Dashboard,
      meta: {requiresAuth: true, requiresAdmin: true},
    },
    {
      path: '/dashboard/posts',
      name: 'PostIndex',
      component: PostIndex,
      meta: {requiresAuth: true, requiresAdmin: true},
    },
    {
      path: '/dashboard/posts/create',
      name: 'PostCreate',
      component: PostCreate,
      meta: {requiresAuth: true, requiresAdmin: true},
    },
    {
      path: '/dashboard/posts/:slug',
      name: 'PostView',
      component: PostView,
      meta: {requiresAuth: true, requiresAdmin: true},
      props: true,
    },
    {
      path: '/dashboard/posts/:slug/edit',
      name: 'PostEdit',
      component: PostEdit,
      meta: {requiresAuth: true, requiresAdmin: true},
      props: true,
    },
    {
      path: '/dashboard/products',
      name: 'ProductIndex',
      component: ProductIndex,
      meta: {requiresAuth: true, requiresAdmin: true},
    },
    {
      path: '/dashboard/products/create',
      name: 'ProductCreate',
      component: ProductCreate,
      meta: {requiresAuth: true, requiresAdmin: true},
    },
    {
      path: '/dashboard/products/:slug',
      name: 'ProductView',
      component: ProductView,
      meta: {requiresAuth: true, requiresAdmin: true},
      props: true,
    },
    {
      path: '/dashboard/products/:slug/edit',
      name: 'ProductEdit',
      component: ProductEdit,
      meta: {requiresAuth: true, requiresAdmin: true},
      props: true,
    },
    {
      path: '/404',
      name: '404',
      component: () => import('@/views/404.vue')
    },
    {
      path: '/500',
      name: '500',
      component: () => import('@/views/500.vue')
    },
  ],
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  
  // Redirect guests to login for protected routes
  if (to.matched.some((record) => record.meta.requiresAuth) && !auth.isLoggedIn) {
    next({name: 'login'});
  } 
  // Redirect logged in users away from guest routes
  else if (to.matched.some((record) => record.meta.requiresGuest) && auth.isLoggedIn) {
    if (auth.isAdmin()) {
      next({name: 'dashboard'});
    } else {
      next({name: 'home'});
    }
  }
  // Redirect non-admins from admin routes
  else if (to.matched.some((record) => record.meta.requiresAdmin) && !auth.isAdmin()) {
    next({name: 'home'});
  }
  else {
    next();
  }
})

export default router
