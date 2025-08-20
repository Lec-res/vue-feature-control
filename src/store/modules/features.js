import { defineStore } from 'pinia';
import { FEATURE_CONFIG } from '@/config/features';

export const useFeaturesStore = defineStore('features', {
  state: () => ({
    features: FEATURE_CONFIG
  }),

  getters: {
    completedFeaturesCount: (state) => {
      return Object.values(state.features).filter(
        feature => feature.status === 'completed'
      ).length;
    },

    developmentFeaturesCount: (state) => {
      return Object.values(state.features).filter(
        feature => feature.status === 'development'
      ).length;
    },

    completedFeatures: (state) => {
      return Object.keys(state.features).filter(
        key => state.features[key].status === 'completed'
      );
    },

    developmentFeatures: (state) => {
      return Object.keys(state.features).filter(
        key => state.features[key].status === 'development'
      );
    }
  }
});
