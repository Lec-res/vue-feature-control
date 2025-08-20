<template>
  <div>
    <div class="feature-card development">
      <h2>🚧 系统配置 (开发中)</h2>
      <p>系统核心设置管理 - 仅限开发者访问</p>
    </div>

    <WarningBox
      type="error"
      title="🔒 开发者专用"
      message="此功能仅在开发模式下可见，包含敏感的系统配置选项。"
    />

    <div class="content-grid">
      <div class="content-card">
        <h3>⚙️ 基础配置</h3>
        <div class="config-sections">
          <div class="config-section">
            <div class="section-header">
              <span class="section-icon">🗄️</span>
              <div class="section-info">
                <div class="section-title">数据库连接</div>
                <div class="section-status in-progress">配置中</div>
              </div>
              <div class="section-progress">75%</div>
            </div>
            <div class="section-details">
              <div class="detail-item">
                <span>主数据库</span>
                <span class="status-indicator connected">已连接</span>
              </div>
              <div class="detail-item">
                <span>缓存数据库</span>
                <span class="status-indicator connecting">连接中</span>
              </div>
              <div class="detail-item">
                <span>备份数据库</span>
                <span class="status-indicator disconnected">未配置</span>
              </div>
            </div>
          </div>

          <div class="config-section">
            <div class="section-header">
              <span class="section-icon">⚡</span>
              <div class="section-info">
                <div class="section-title">缓存策略</div>
                <div class="section-status pending">待设计</div>
              </div>
              <div class="section-progress">0%</div>
            </div>
            <div class="section-details">
              <div class="detail-item">
                <span>页面缓存</span>
                <span class="status-indicator disconnected">未启用</span>
              </div>
              <div class="detail-item">
                <span>API缓存</span>
                <span class="status-indicator disconnected">未启用</span>
              </div>
              <div class="detail-item">
                <span>静态资源</span>
                <span class="status-indicator disconnected">未配置</span>
              </div>
            </div>
          </div>

          <div class="config-section">
            <div class="section-header">
              <span class="section-icon">📝</span>
              <div class="section-info">
                <div class="section-title">日志级别</div>
                <div class="section-status completed">已完成</div>
              </div>
              <div class="section-progress">100%</div>
            </div>
            <div class="section-details">
              <div class="detail-item">
                <span>错误日志</span>
                <span class="status-indicator connected">已启用</span>
              </div>
              <div class="detail-item">
                <span>调试日志</span>
                <span class="status-indicator connected">已启用</span>
              </div>
              <div class="detail-item">
                <span>访问日志</span>
                <span class="status-indicator connected">已启用</span>
              </div>
            </div>
          </div>

          <div class="config-section">
            <div class="section-header">
              <span class="section-icon">🛡️</span>
              <div class="section-info">
                <div class="section-title">安全策略</div>
                <div class="section-status in-progress">开发中</div>
              </div>
              <div class="section-progress">45%</div>
            </div>
            <div class="section-details">
              <div class="detail-item">
                <span>身份验证</span>
                <span class="status-indicator connecting">测试中</span>
              </div>
              <div class="detail-item">
                <span>数据加密</span>
                <span class="status-indicator connected">已启用</span>
              </div>
              <div class="detail-item">
                <span>访问控制</span>
                <span class="status-indicator connecting">开发中</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="content-card">
        <h3>🔐 权限管理</h3>
        <div class="permission-system">
          <div class="permission-overview">
            <div class="permission-stat">
              <div class="stat-number">{{ permissionData.totalRoles }}</div>
              <div class="stat-label">角色定义</div>
              <div class="stat-status design">设计中</div>
            </div>

            <div class="permission-stat">
              <div class="stat-number">{{ permissionData.permissions }}</div>
              <div class="stat-label">权限节点</div>
              <div class="stat-status pending">待开发</div>
            </div>

            <div class="permission-stat">
              <div class="stat-number">{{ permissionData.policies }}</div>
              <div class="stat-label">访问策略</div>
              <div class="stat-status in-progress">开发中</div>
            </div>
          </div>

          <div class="permission-matrix">
            <h4>权限矩阵预览</h4>
            <div class="matrix-placeholder">
              <div class="matrix-grid">
                <div class="matrix-cell header">角色</div>
                <div class="matrix-cell header">读取</div>
                <div class="matrix-cell header">写入</div>
                <div class="matrix-cell header">删除</div>

                <div class="matrix-cell">管理员</div>
                <div class="matrix-cell granted">✓</div>
                <div class="matrix-cell granted">✓</div>
                <div class="matrix-cell granted">✓</div>

                <div class="matrix-cell">编辑者</div>
                <div class="matrix-cell granted">✓</div>
                <div class="matrix-cell granted">✓</div>
                <div class="matrix-cell denied">✗</div>

                <div class="matrix-cell">查看者</div>
                <div class="matrix-cell granted">✓</div>
                <div class="matrix-cell denied">✗</div>
                <div class="matrix-cell denied">✗</div>
              </div>
              <div class="matrix-note">
                <span>🚧 权限矩阵开发中，当前为设计稿</span>
              </div>
            </div>
          </div>

          <button class="btn" disabled @click="testPermissions">权限测试 (不可用)</button>
        </div>
      </div>

      <div class="content-card">
        <h3>🔧 开发工具</h3>
        <div class="dev-tools-grid">
          <div class="tool-card">
            <div class="tool-icon">🔍</div>
            <div class="tool-name">系统监控</div>
            <button class="btn tool-btn" @click="openMonitor">打开监控</button>
          </div>

          <div class="tool-card">
            <div class="tool-icon">📊</div>
            <div class="tool-name">性能分析</div>
            <button class="btn tool-btn" @click="runProfiler">运行分析</button>
          </div>

          <div class="tool-card">
            <div class="tool-icon">🗃️</div>
            <div class="tool-name">数据库管理</div>
            <button class="btn tool-btn" disabled>管理数据库</button>
          </div>

          <div class="tool-card">
            <div class="tool-icon">🔄</div>
            <div class="tool-name">部署管理</div>
            <button class="btn tool-btn" disabled>部署设置</button>
          </div>
        </div>
      </div>

      <div class="content-card">
        <h3>📋 环境变量</h3>
        <div class="env-variables">
          <div class="env-group">
            <h4>数据库配置</h4>
            <div class="env-list">
              <div class="env-item">
                <span class="env-key">DB_HOST</span>
                <span class="env-value">localhost:5432</span>
                <span class="env-status connected">✓</span>
              </div>
              <div class="env-item">
                <span class="env-key">DB_NAME</span>
                <span class="env-value">vue_system</span>
                <span class="env-status connected">✓</span>
              </div>
              <div class="env-item">
                <span class="env-key">REDIS_URL</span>
                <span class="env-value">redis://localhost:6379</span>
                <span class="env-status disconnected">✗</span>
              </div>
            </div>
          </div>

          <div class="env-group">
            <h4>API配置</h4>
            <div class="env-list">
              <div class="env-item">
                <span class="env-key">API_BASE_URL</span>
                <span class="env-value">http://localhost:3000</span>
                <span class="env-status connected">✓</span>
              </div>
              <div class="env-item">
                <span class="env-key">API_TIMEOUT</span>
                <span class="env-value">30000</span>
                <span class="env-status connected">✓</span>
              </div>
              <div class="env-item">
                <span class="env-key">RATE_LIMIT</span>
                <span class="env-value">1000/hour</span>
                <span class="env-status connecting">⚠</span>
              </div>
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
  name: 'SystemSettings',
  components: {
    WarningBox
  },
  setup() {
    const permissionData = reactive({
      totalRoles: 5,
      permissions: 24,
      policies: 12
    });

    const testPermissions = () => {
      alert('🔐 权限测试功能开发中...');
    };

    const openMonitor = () => {
      alert('🔍 系统监控面板：\n- CPU使用率: 23%\n- 内存使用: 1.2GB\n- 网络IO: 45MB/s\n- 活跃连接: 156');
    };

    const runProfiler = () => {
      alert('📊 性能分析报告：\n- 页面渲染: 16ms\n- API响应: 245ms\n- 数据库查询: 89ms\n- 总体评分: B+');
    };

    return {
      permissionData,
      testPermissions,
      openMonitor,
      runProfiler
    };
  }
};
</script>

<style scoped>
.config-sections {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.config-section {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  background: #f8fafc;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.section-icon {
  font-size: 20px;
}

.section-info {
  flex: 1;
}

.section-title {
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 4px;
}

.section-status {
  font-size: 12px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 8px;
  width: fit-content;
}

.section-progress {
  font-size: 14px;
  font-weight: 600;
  color: #059669;
  background: #dcfce7;
  padding: 4px 10px;
  border-radius: 8px;
}

.section-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-left: 32px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  font-size: 14px;
}

.status-indicator {
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
}

.status-indicator.connected {
  background: #dcfce7;
  color: #166534;
}

.status-indicator.connecting {
  background: #fef3c7;
  color: #92400e;
}

.status-indicator.disconnected {
  background: #fecaca;
  color: #991b1b;
}

.permission-system {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.permission-overview {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.permission-stat {
  text-align: center;
  padding: 16px;
  background: #f8fafc;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
}

.stat-number {
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 13px;
  color: #64748b;
  margin-bottom: 6px;
}

.stat-status {
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 6px;
}

.matrix-placeholder {
  margin-top: 15px;
}

.matrix-placeholder h4 {
  margin-bottom: 12px;
  color: #374151;
  font-size: 16px;
}

.matrix-grid {
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  gap: 1px;
  background: #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 12px;
}

.matrix-cell {
  background: white;
  padding: 10px 12px;
  text-align: center;
  font-size: 13px;
}

.matrix-cell.header {
  background: #f1f5f9;
  font-weight: 600;
  color: #374151;
}

.matrix-cell.granted {
  color: #059669;
  font-weight: 600;
}

.matrix-cell.denied {
  color: #dc2626;
  font-weight: 600;
}

.matrix-note {
  text-align: center;
  font-size: 12px;
  color: #64748b;
  font-style: italic;
}

.dev-tools-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.tool-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  transition: all 0.3s ease;
}

.tool-card:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
}

.tool-icon {
  font-size: 32px;
  margin-bottom: 10px;
}

.tool-name {
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 12px;
  font-size: 14px;
}

.tool-btn {
  padding: 8px 16px;
  font-size: 12px;
  width: 100%;
}

.env-variables {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.env-group h4 {
  color: #374151;
  margin-bottom: 10px;
  font-size: 16px;
}

.env-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.env-item {
  display: grid;
  grid-template-columns: 1fr 2fr auto;
  gap: 12px;
  align-items: center;
  padding: 8px 12px;
  background: #f8fafc;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}

.env-key {
  font-family: 'Courier New', monospace;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
}

.env-value {
  font-family: 'Courier New', monospace;
  font-size: 13px;
  color: #1e293b;
  background: white;
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid #e2e8f0;
}

.env-status {
  font-size: 14px;
  font-weight: 600;
}
</style>
