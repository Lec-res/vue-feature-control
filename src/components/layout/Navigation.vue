<template>
  <nav class="navigation">
    <router-link
      v-for="route in visibleRoutes"
      :key="route.path"
      :to="route.path"
      class="nav-item"
      :class="{ disabled: !route.accessible }"
    >
      <span>{{ route.meta.icon }}</span>
      <span>{{ featuresStore.features[route.meta.feature]?.name || route.name }}</span>
    </router-link>
  </nav>
</template>

<script>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useSettingsStore } from '@/store/modules/settings';
import { useFeaturesStore } from '@/store/modules/features';
import { getVisibleRoutes } from '@/utils/accessControl';
import { storeToRefs } from 'pinia';

export default {
  name: 'Navigation',
  setup() {
    const router = useRouter();
    const settingsStore = useSettingsStore();
    const featuresStore = useFeaturesStore();
    const { userSettings } = storeToRefs(settingsStore);

    const visibleRoutes = computed(() => {
      const routes = router.getRoutes().filter(route => route.meta?.feature);
      return getVisibleRoutes(routes, userSettings.value);
    });

    return {
      visibleRoutes,
      featuresStore
    };
  }
};
</script>

<style scoped>
.navigation {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.nav-item {
  padding: 14px 20px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: white;
  text-decoration: none;
  border-radius: 25px;
  transition: all 0.3s ease;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
}

.nav-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4);
}

.nav-item.disabled {
  background: #94a3b8;
  cursor: not-allowed;
  pointer-events: none;
  box-shadow: none;
}

.nav-item.router-link-active {
  background: linear-gradient(135deg, #d946ef, #f97316);
  box-shadow: 0 6px 20px rgba(217, 70, 239, 0.4);
}
</style>
