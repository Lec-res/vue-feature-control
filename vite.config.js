// 改为静态导入
import bundleAnalyzer from 'vite-bundle-analyzer';
import autoprefixer from 'autoprefixer';
import cssnano from 'cssnano';
import { defineConfig } from 'vite'

export default defineConfig(({ command, mode }) => {
  const isDev = command === 'serve';
  const isProd = command === 'build';
  const isAnalyze = mode === 'analyze';

  return {
    plugins: [
      vue({
        // 移除已废弃的 reactivityTransform
        script: {
          defineModel: true
        }
      }),

      // 添加错误处理
      ...(isAnalyze ? [bundleAnalyzer({
        analyzerMode: 'server',
        openAnalyzer: true
      })] : [])
    ],

    // 修复 manualChunks
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vue-vendor': ['vue', 'vue-router', 'pinia'],
            // 移除有问题的 utils 配置或改为正确的模块 ID
          }
        }
      }
    },

    // 添加 SCSS 文件存在性检查或使用 try-catch
  };
});
