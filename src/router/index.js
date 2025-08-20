import { createRouter, createWebHistory } from 'vue-router';
import { useSettingsStore } from '@/store/modules/settings';
import { FEATURE_CONFIG } from '@/config/features';
import { checkFeatureAccess } from '@/utils/accessControl';

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomePage.vue'),
    meta: {
      icon: '🏠',
      feature: 'home'
    }
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: {
      icon: '📊',
      feature: 'dashboard'
    }
  },
  {
    path: '/users',
    name: 'users',
    component: () => import('@/views/UserManagement.vue'),
    meta: {
      icon: '👥',
      feature: 'users'
    }
  },
  {
    path: '/products',
    name: 'products',
    component: () => import('@/views/ProductManagement.vue'),
    meta: {
      icon: '📦',
      feature: 'products'
    }
  },
  {
    path: '/orders',
    name: 'orders',
    component: () => import('@/views/OrderSystem.vue'),
    meta: {
      icon: '📋',
      feature: 'orders'
    }
  },
  {
    path: '/reports',
    name: 'reports',
    component: () => import('@/views/ReportsSystem.vue'),
    meta: {
      icon: '📈',
      feature: 'reports'
    }
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('@/views/SystemSettings.vue'),
    meta: {
      icon: '⚙️',
      feature: 'settings'
    }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// 全局路由守卫
router.beforeEach((to, from, next) => {
  const settingsStore = useSettingsStore();

  if (!to.meta.feature) {
    next();
    return;
  }

  const featureConfig = FEATURE_CONFIG[to.meta.feature];
  if (!featureConfig) {
    next('/');
    return;
  }

  const canAccess = checkFeatureAccess(featureConfig, settingsStore.userSettings);

  if (!canAccess) {
    alert(`🚫 访问受限：${featureConfig.name} 在当前模式下不可用`);
    next(from.path || '/');
    return;
  }

  next();
});

export default router;
