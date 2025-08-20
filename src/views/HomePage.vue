<template>
  <div>
    <div class="feature-card">
      <h2>🏠 系统概览</h2>
      <p>欢迎使用功能控制演示系统，这里展示了路由配置在功能管理中的核心作用</p>
    </div>

    <div class="content-grid">
      <div class="content-card">
        <h3>✅ 已完成功能</h3>
        <p>这些功能已经开发完毕，通过了所有测试，可以安全使用</p>
        <ul class="data-list">
          <li v-for="feature in completedFeatures" :key="feature" class="data-item">
            {{ featuresStore.features[feature].icon }} {{ featuresStore.features[feature].name }}
          </li>
        </ul>
      </div>

      <div class="content-card">
        <h3>🚧 开发中功能</h3>
        <p>这些功能正在开发阶段，仅在特定模式下可见</p>
        <ul class="data-list">
          <li v-for="feature in developmentFeatures" :key="feature" class="data-item">
            {{ featuresStore.features[feature].icon }} {{ featuresStore.features[feature].name }}
          </li>
        </ul>
      </div>

      <div class="content-card">
        <h3>🎯 路由控制机制</h3>
        <p>系统通过以下机制实现功能控制：</p>
        <ul style="margin-top: 10px; color: #64748b;">
          <li>• 动态路由过滤</li>
          <li>• 访问权限控制</li>
          <li>• 环境隔离保护</li>
          <li>• 自动重定向处理</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import { useFeaturesStore } from '@/store/modules/features';
import { storeToRefs } from 'pinia';

export default {
  name: 'HomePage',
  setup() {
    const featuresStore = useFeaturesStore();
    const { completedFeatures, developmentFeatures } = storeToRefs(featuresStore);

    return {
      featuresStore,
      completedFeatures,
      developmentFeatures
    };
  }
};
</script>

<style scoped>
.feature-card {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: white;
  padding: 25px;
  border-radius: 16px;
  margin-bottom: 25px;
  box-shadow: 0 8px 25px rgba(99, 102, 241, 0.3);
}

.feature-card h2 {
  margin-bottom: 8px;
  font-size: 24px;
}

.feature-card p {
  opacity: 0.9;
  font-size: 16px;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 20px;
  margin-top: 25px;
}

.content-card {
  background: white;
  border-radius: 16px;
  padding: 25px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 1px solid #e2e8f0;
}

.content-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.content-card h3 {
  color: #1e293b;
  margin-bottom: 12px;
  font-size: 18px;
}

.content-card p {
  color: #64748b;
  margin-bottom: 15px;
  line-height: 1.6;
}

.data-list {
  list-style: none;
  padding: 0;
}

.data-item {
  padding: 12px;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.data-item:last-child {
  border-bottom: none;
}
</style>
