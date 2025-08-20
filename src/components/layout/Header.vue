<template>
  <div class="header">
    <h1 class="title">🚀 Vue功能控制系统</h1>
    <p class="subtitle">通过路由配置实现功能的精准控制与渐进式测试</p>

    <ControlPanel />

    <div class="feature-status">
      <StatusBadge
        type="completed"
        :count="completedFeaturesCount"
        text="已完成"
      />
      <StatusBadge
        type="development"
        :count="developmentFeaturesCount"
        text="开发中"
      />
    </div>

    <Navigation />
  </div>
</template>

<script>
import ControlPanel from './ControlPanel.vue';
import Navigation from './Navigation.vue';
import StatusBadge from '@/components/common/StatusBadge.vue';
import { useFeaturesStore } from '@/store/modules/features';

export default {
  name: 'Header',
  components: {
    ControlPanel,
    Navigation,
    StatusBadge
  },
  setup() {
    const featuresStore = useFeaturesStore();

    return {
      completedFeaturesCount: featuresStore.completedFeaturesCount,
      developmentFeaturesCount: featuresStore.developmentFeaturesCount
    };
  }
};
</script>
