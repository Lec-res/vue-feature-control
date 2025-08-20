import { defineStore } from 'pinia';

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    isDevelopmentMode: false,
    isInternalTesting: false,
    isStrictMode: true
  }),

  getters: {
    userSettings: (state) => ({
      isDevelopmentMode: state.isDevelopmentMode,
      isInternalTesting: state.isInternalTesting,
      isStrictMode: state.isStrictMode
    })
  },

  actions: {
    toggleDevelopmentMode() {
      this.isDevelopmentMode = !this.isDevelopmentMode;
    },

    toggleInternalTesting() {
      this.isInternalTesting = !this.isInternalTesting;
    },

    toggleStrictMode() {
      this.isStrictMode = !this.isStrictMode;
    }
  }
});
