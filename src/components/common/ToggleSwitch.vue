<template>
  <div class="toggle-group">
    <span class="toggle-label" :class="{ disabled }">{{ label }}</span>
    <label class="toggle-switch" :class="{ disabled }">
      <input
        type="checkbox"
        class="toggle-input"
        :checked="modelValue"
        :disabled="disabled"
        @change="handleChange"
      >
      <span class="toggle-slider" :class="{ active: modelValue }"></span>
    </label>
  </div>
</template>

<script>
export default {
  name: 'ToggleSwitch',
  props: {
    label: {
      type: String,
      required: true
    },
    modelValue: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    },
    size: {
      type: String,
      default: 'medium',
      validator: (value) => ['small', 'medium', 'large'].includes(value)
    }
  },
  emits: ['update:modelValue', 'change'],
  methods: {
    handleChange(event) {
      if (this.disabled) return;

      const newValue = event.target.checked;
      this.$emit('update:modelValue', newValue);
      this.$emit('change', newValue);
    }
  }
};
</script>

<style scoped>
.toggle-group {
  display: flex;
  align-items: center;
  gap: 10px;
  transition: opacity 0.3s ease;
}

.toggle-group:has(.disabled) {
  opacity: 0.6;
}

.toggle-label {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  transition: color 0.3s ease;
  user-select: none;
}

.toggle-label.disabled {
  color: #9ca3af;
  cursor: not-allowed;
}

.toggle-switch {
  position: relative;
  width: 52px;
  height: 28px;
  cursor: pointer;
  transition: opacity 0.3s ease;
}

.toggle-switch.disabled {
  cursor: not-allowed;
}

.toggle-input {
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
}

.toggle-slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #cbd5e1;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 28px;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
}

.toggle-slider:before {
  position: absolute;
  content: "";
  height: 22px;
  width: 22px;
  left: 3px;
  bottom: 3px;
  background: white;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 50%;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

.toggle-input:checked + .toggle-slider,
.toggle-slider.active {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  box-shadow: 0 0 15px rgba(99, 102, 241, 0.3);
}

.toggle-input:checked + .toggle-slider:before,
.toggle-slider.active:before {
  transform: translateX(24px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.toggle-switch.disabled .toggle-slider {
  background: #f1f5f9;
  cursor: not-allowed;
}

.toggle-switch.disabled .toggle-slider:before {
  background: #e2e8f0;
}

.toggle-switch.disabled .toggle-input:checked + .toggle-slider {
  background: #cbd5e1;
}

/* 尺寸变体 */
.toggle-switch.small {
  width: 44px;
  height: 24px;
}

.toggle-switch.small .toggle-slider:before {
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
}

.toggle-switch.small .toggle-input:checked + .toggle-slider:before {
  transform: translateX(20px);
}

.toggle-switch.large {
  width: 60px;
  height: 32px;
}

.toggle-switch.large .toggle-slider:before {
  height: 26px;
  width: 26px;
  left: 3px;
  bottom: 3px;
}

.toggle-switch.large .toggle-input:checked + .toggle-slider:before {
  transform: translateX(28px);
}

/* 悬停效果 */
.toggle-switch:not(.disabled):hover .toggle-slider {
  background: #94a3b8;
}

.toggle-switch:not(.disabled):hover .toggle-input:checked + .toggle-slider {
  background: linear-gradient(135deg, #5b5fd1, #7c3aed);
}

/* 焦点状态 */
.toggle-input:focus + .toggle-slider {
  outline: 2px solid #6366f1;
  outline-offset: 2px;
}

/* 动画效果 */
@keyframes switch-on {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes switch-off {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(0.95);
  }
  100% {
    transform: scale(1);
  }
}

.toggle-input:checked + .toggle-slider {
  animation: switch-on 0.3s ease;
}

.toggle-slider:not(.active) {
  animation: switch-off 0.3s ease;
}
</style>
