import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';

// 导入全局样式
import '@/assets/styles/global.css';

// 创建Vue应用实例
const app = createApp(App);

// 创建Pinia存储实例
const pinia = createPinia();

// 全局错误处理
app.config.errorHandler = (err, vm, info) => {
  console.error('Vue Error:', err);
  console.error('Component:', vm);
  console.error('Info:', info);

  // 在开发环境下显示更详细的错误信息
  if (import.meta.env.DEV) {
    alert(`发生错误: ${err.message}\n\n详情请查看控制台`);
  }
};

// 全局警告处理
app.config.warnHandler = (msg, vm, trace) => {
  console.warn('Vue Warning:', msg);
  console.warn('Component:', vm);
  console.warn('Trace:', trace);
};

// 全局属性和方法
app.config.globalProperties.$log = (message, type = 'info') => {
  const timestamp = new Date().toLocaleTimeString();
  console.log(`[${timestamp}] ${type.toUpperCase()}: ${message}`);
};

// 全局过滤器（Vue 3中需要通过全局属性实现）
app.config.globalProperties.$filters = {
  currency: (value) => {
    if (!value) return '¥0';
    return `¥${Number(value).toLocaleString()}`;
  },

  formatDate: (date, format = 'YYYY-MM-DD') => {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');

    return format
      .replace('YYYY', year)
      .replace('MM', month)
      .replace('DD', day)
      .replace('HH', hours)
      .replace('mm', minutes);
  },

  truncate: (text, length = 50) => {
    if (!text) return '';
    return text.length > length ? text.substring(0, length) + '...' : text;
  }
};

// 全局混入（谨慎使用）
app.mixin({
  methods: {
    // 通用的成功提示方法
    showSuccess(message) {
      alert(`✅ ${message}`);
    },

    // 通用的错误提示方法
    showError(message) {
      alert(`❌ ${message}`);
    },

    // 通用的确认对话框
    confirmAction(message) {
      return confirm(`⚠️ ${message}`);
    },

    // 延迟执行
    delay(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    }
  }
});

// 安装插件
app.use(pinia);
app.use(router);

// 开发环境的调试工具
if (import.meta.env.DEV) {
  // 将应用实例挂载到window对象上，方便调试
  window.__VUE_APP__ = app;

  // 路由调试
  router.beforeEach((to, from, next) => {
    console.log(`[Router] 导航: ${from.path} -> ${to.path}`);
    next();
  });

  router.afterEach((to, from) => {
    console.log(`[Router] 导航完成: ${to.path}`);
  });
}

// 挂载应用
app.mount('#app');

// 性能监控
if (import.meta.env.DEV) {
  // 页面加载性能
  window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`[Performance] 页面加载时间: ${loadTime.toFixed(2)}ms`);
  });

  // 监听未捕获的Promise错误
  window.addEventListener('unhandledrejection', (event) => {
    console.error('[Promise] 未捕获的Promise错误:', event.reason);
    event.preventDefault(); // 阻止默认的控制台错误输出
  });
}

// 导出应用实例供测试使用
export default app;
