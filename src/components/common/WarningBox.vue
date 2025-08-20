<template>
  <div class="warning-box" :class="type">
    <div class="warning-header">
      <span class="warning-icon">{{ getIcon() }}</span>
      <h4 class="warning-title">{{ title }}</h4>
    </div>
    <div class="warning-content">
      <p class="warning-message">{{ message }}</p>
      <div v-if="$slots.default" class="warning-extra">
        <slot></slot>
      </div>
    </div>
    <button v-if="dismissible" @click="dismiss" class="warning-close">×</button>
  </div>
</template>

<script>
export default {
  name: 'WarningBox',
  props: {
    type: {
      type: String,
      default: 'warning',
      validator: (value) => ['info', 'warning', 'error', 'success'].includes(value)
    },
    title: {
      type: String,
      required: true
    },
    message: {
      type: String,
      required: true
    },
    dismissible: {
      type: Boolean,
      default: false
    }
  },
  emits: ['dismiss'],
  methods: {
    getIcon() {
      const icons = {
        info: 'ℹ️',
        warning: '⚠️',
        error: '❌',
        success: '✅'
      };
      return icons[this.type] || '⚠️';
    },
    dismiss() {
      this.$emit('dismiss');
    }
  }
};
</script>

<style scoped>
.warning-box {
  border-radius: 12px;
  padding: 16px;
  margin: 15px 0;
  position: relative;
  border-left: 4px solid;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.warning-box.info {
  background: linear-gradient(135deg, #dbeafe, #bfdbfe);
  border-left-color: #3b82f6;
}

.warning-box.info .warning-title {
  color: #1d4ed8;
}

.warning-box.info .warning-message {
  color: #1e40af;
}

.warning-box.warning {
  background: linear-gradient(135deg, #fef3c7, #fde68a);
  border-left-color: #f59e0b;
}

.warning-box.warning .warning-title {
  color: #92400e;
}

.warning-box.warning .warning-message {
  color: #b45309;
}

.warning-box.error {
  background: linear-gradient(135deg, #fecaca, #fca5a5);
  border-left-color: #ef4444;
}

.warning-box.error .warning-title {
  color: #991b1b;
}

.warning-box.error .warning-message {
  color: #dc2626;
}

.warning-box.success {
  background: linear-gradient(135deg, #dcfce7, #bbf7d0);
  border-left-color: #10b981;
}

.warning-box.success .warning-title {
  color: #065f46;
}

.warning-box.success .warning-message {
  color: #059669;
}

.warning-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.warning-icon {
  font-size: 18px;
}

.warning-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.warning-message {
  margin: 0;
  line-height: 1.5;
}

.warning-extra {
  margin-top: 12px;
}

.warning-close {
  position: absolute;
  top: 12px;
  right: 12px;
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: inherit;
  opacity: 0.7;
  transition: opacity 0.2s;
  padding: 4px;
  border-radius: 4px;
}

.warning-close:hover {
  opacity: 1;
  background: rgba(0, 0, 0, 0.1);
}
</style>
