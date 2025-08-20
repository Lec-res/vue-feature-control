<template>
  <div class="control-panel">
    <div class="control-title">
      ⚙️ 环境配置控制
    </div>
    <div class="control-options">
      <ToggleSwitch
        label="开发模式"
        v-model="isDevelopmentMode"
      />
      <ToggleSwitch
        label="内部测试"
        v-model="isInternalTesting"
      />
      <ToggleSwitch
        label="严格模式"
        v-model="isStrictMode"
      />
    </div>
  </div>
</template>

<script>
import ToggleSwitch from '@/components/common/ToggleSwitch.vue';
import { useSettingsStore } from '@/store/modules/settings';
import { storeToRefs } from 'pinia';

export default {
  name: 'ControlPanel',
  components: {
    ToggleSwitch
  },
  setup() {
    const settingsStore = useSettingsStore();
    const { isDevelopmentMode, isInternalTesting, isStrictMode } = storeToRefs(settingsStore);

    return {
      isDevelopmentMode,
      isInternalTesting,
      isStrictMode
    };
  }
};
</script>

<style scoped>
.control-panel {
  background: #f8fafc;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border-left: 4px solid #6366f1;
}

.control-title {
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.control-options {
  display: flex;
  gap: 25px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
