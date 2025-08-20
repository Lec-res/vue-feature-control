<template>
  <div>
    <div class="feature-card development">
      <h2>🚧 报表分析 (开发中)</h2>
      <p>高级数据分析功能 - 内部测试阶段</p>
    </div>

    <WarningBox
      type="warning"
      title="内测功能"
      message="此模块正在内部测试中，数据可能不准确，功能可能发生变化。"
    />

    <div class="content-grid">
      <div class="content-card">
        <h3>📊 图表组件</h3>
        <div class="chart-components">
          <div class="component-item">
            <div class="component-header">
              <span class="component-icon">📊</span>
              <div class="component-info">
                <div class="component-name">柱状图</div>
                <div class="component-status in-progress">开发中</div>
              </div>
            </div>
            <div class="component-progress">
              <div class="progress-bar">
                <div class="progress-fill" style="width: 60%"></div>
              </div>
              <span class="progress-text">60%</span>
            </div>
          </div>

          <div class="component-item">
            <div class="component-header">
              <span class="component-icon">📈</span>
              <div class="component-info">
                <div class="component-name">折线图</div>
                <div class="component-status pending">待开发</div>
              </div>
            </div>
            <div class="component-progress">
              <div class="progress-bar">
                <div class="progress-fill" style="width: 0%"></div>
              </div>
              <span class="progress-text">0%</span>
            </div>
          </div>

          <div class="component-item">
            <div class="component-header">
              <span class="component-icon">🥧</span>
              <div class="component-info">
                <div class="component-name">饼图</div>
                <div class="component-status pending">待开发</div>
              </div>
            </div>
            <div class="component-progress">
              <div class="progress-bar">
                <div class="progress-fill" style="width: 0%"></div>
              </div>
              <span class="progress-text">0%</span>
            </div>
          </div>

          <div class="component-item">
            <div class="component-header">
              <span class="component-icon">⚡</span>
              <div class="component-info">
                <div class="component-name">仪表盘</div>
                <div class="component-status design">设计中</div>
              </div>
            </div>
            <div class="component-progress">
              <div class="progress-bar">
                <div class="progress-fill" style="width: 25%"></div>
              </div>
              <span class="progress-text">25%</span>
            </div>
          </div>
        </div>

        <button class="btn" disabled @click="generateChart">生成图表 (开发中)</button>
      </div>

      <div class="content-card">
        <h3>📈 数据源</h3>
        <div class="data-sources">
          <div class="data-source-item">
            <div class="source-header">
              <span class="source-icon">💰</span>
              <div class="source-details">
                <div class="source-name">销售数据</div>
                <div class="source-status simulating">模拟中</div>
              </div>
            </div>
            <div class="source-stats">
              <span>{{ mockData.salesData.records }} 条记录</span>
            </div>
          </div>

          <div class="data-source-item">
            <div class="source-header">
              <span class="source-icon">👥</span>
              <div class="source-details">
                <div class="source-name">用户行为</div>
                <div class="source-status collecting">收集中</div>
              </div>
            </div>
            <div class="source-stats">
              <span>{{ mockData.userBehavior.events }} 个事件</span>
            </div>
          </div>

          <div class="data-source-item">
            <div class="source-header">
              <span class="source-icon">📋</span>
              <div class="source-details">
                <div class="source-name">财务报表</div>
                <div class="source-status pending">待集成</div>
              </div>
            </div>
            <div class="source-stats">
              <span>0 条记录</span>
            </div>
          </div>
        </div>

        <button class="btn" disabled @click="syncData">数据同步 (测试中)</button>
      </div>

      <div class="content-card">
        <h3>🎯 预览报表</h3>
        <div class="report-preview">
          <div class="preview-placeholder">
            <div class="placeholder-icon">📊</div>
            <div class="placeholder-text">图表预览区域</div>
            <div class="placeholder-subtitle">开发完成后此处将显示实时图表</div>
          </div>

          <div class="preview-controls">
            <select class="preview-select" disabled>
              <option>选择报表类型</option>
              <option>销售趋势</option>
              <option>用户分析</option>
              <option>财务概览</option>
            </select>
            <button class="btn secondary" disabled>刷新数据</button>
          </div>
        </div>
      </div>

      <div class="content-card">
        <h3>⚙️ 配置选项</h3>
        <div class="config-options">
          <div class="config-group">
            <label class="config-label">
              <input type="checkbox" disabled> 实时更新
            </label>
            <label class="config-label">
              <input type="checkbox" disabled> 自动刷新
            </label>
            <label class="config-label">
              <input type="checkbox" disabled> 数据导出
            </label>
          </div>

          <div class="config-group">
            <div class="config-item">
              <span>更新频率</span>
              <select disabled class="config-select">
                <option>5分钟</option>
                <option>15分钟</option>
                <option>1小时</option>
              </select>
            </div>

            <div class="config-item">
              <span>图表主题</span>
              <select disabled class="config-select">
                <option>默认</option>
                <option>深色</option>
                <option>彩色</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { reactive } from 'vue';
import WarningBox from '@/components/common/WarningBox.vue';

export default {
  name: 'ReportsSystem',
  components: {
    WarningBox
  },
  setup() {
    const mockData = reactive({
      salesData: {
        records: 15847
      },
      userBehavior: {
        events: 98532
      }
    });

    const generateChart = () => {
      alert('📊 图表生成功能开发中，当前完成度60%...');
    };

    const syncData = () => {
      mockData.salesData.records += Math.floor(Math.random() * 100);
      mockData.userBehavior.events += Math.floor(Math.random() * 500);
      alert('🔄 数据同步测试完成！部分数据源仍在开发中。');
    };

    return {
      mockData,
      generateChart,
      syncData
    };
  }
};
</script>

<style scoped>
.chart-components {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.component-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.component-header {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
}

.component-icon {
  font-size: 18px;
}

.component-info {
  display: flex;
  flex-direction: column;
}

.component-name {
  font-weight: 600;
  color: #1e293b;
  font-size: 14px;
}

.component-status {
  font-size: 12px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 8px;
  margin-top: 2px;
  width: fit-content;
}

.component-status.completed {
  background: #dcfce7;
  color: #166534;
}

.component-status.in-progress {
  background: #fef3c7;
  color: #92400e;
}

.component-status.pending {
  background: #fecaca;
  color: #991b1b;
}

.component-status.design {
  background: #e0e7ff;
  color: #3730a3;
}

.component-progress {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 120px;
}

.progress-bar {
  width: 80px;
  height: 6px;
  background: #e2e8f0;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(135deg, #10b981, #059669);
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  min-width: 35px;
}

.data-sources {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.data-source-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.source-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.source-icon {
  font-size: 18px;
}

.source-details {
  display: flex;
  flex-direction: column;
}

.source-name {
  font-weight: 600;
  color: #1e293b;
  font-size: 14px;
}

.source-status {
  font-size: 12px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 8px;
  margin-top: 2px;
  width: fit-content;
}

.source-status.simulating {
  background: #dbeafe;
  color: #1d4ed8;
}

.source-status.collecting {
  background: #fef3c7;
  color: #92400e;
}

.source-status.pending {
  background: #fecaca;
  color: #991b1b;
}

.source-stats {
  font-size: 13px;
  color: #64748b;
  font-weight: 500;
}

.report-preview {
  text-align: center;
}

.preview-placeholder {
  background: #f8fafc;
  border: 2px dashed #cbd5e1;
  border-radius: 12px;
  padding: 40px 20px;
  margin-bottom: 20px;
}

.placeholder-icon {
  font-size: 48px;
  margin-bottom: 10px;
  opacity: 0.5;
}

.placeholder-text {
  font-size: 18px;
  font-weight: 600;
  color: #475569;
  margin-bottom: 5px;
}

.placeholder-subtitle {
  font-size: 14px;
  color: #64748b;
}

.preview-controls {
  display: flex;
  gap: 10px;
  justify-content: center;
  align-items: center;
}

.preview-select {
  padding: 8px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: white;
  font-size: 14px;
}

.config-options {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.config-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.config-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #374151;
  cursor: pointer;
}

.config-label input[disabled] {
  cursor: not-allowed;
  opacity: 0.5;
}

.config-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
}

.config-select {
  padding: 6px 10px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: white;
  font-size: 13px;
}

.config-select:disabled {
  background: #f8fafc;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
