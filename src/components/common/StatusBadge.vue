<template>
  <div class="status-badge" :class="type">
    <span class="status-icon">{{ getIcon() }}</span>
    <span class="status-text">{{ text }}: {{ count }}</span>
  </div>
</template>

<script>
export default {
  name: 'StatusBadge',
  props: {
    type: {
      type: String,
      required: true,
      validator: (value) => ['completed', 'development', 'warning', 'error'].includes(value)
    },
    count: {
      type: Number,
      required: true
    },
    text: {
      type: String,
      required: true
    }
  },
  methods: {
    getIcon() {
      const icons = {
        completed: '✅',
        development: '🚧',
        warning: '⚠️',
        error: '❌'
      };
      return icons[this.type] || '📋';
    }
  }
};
</script>

<style scoped>
.status-badge {
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.3s ease;
}

.status-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.status-badge.completed {
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
}

.status-badge.development {
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: white;
}

.status-badge.warning {
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: white;
}

.status-badge.error {
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  color: white;
}

.status-icon {
  font-size: 16px;
}

.status-text {
  font-weight: 600;
}
</style>
