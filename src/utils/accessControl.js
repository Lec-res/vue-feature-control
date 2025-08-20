import { FEATURE_CONFIG } from '@/config/features';

export function checkFeatureAccess(featureConfig, userSettings) {
  // 已完成的功能始终可访问
  if (featureConfig.status === 'completed') {
    return true;
  }

  // 开发中的功能需要特殊权限
  if (featureConfig.status === 'development') {
    // 严格模式下，只有开发模式才能访问开发中的功能
    if (userSettings.isStrictMode) {
      return userSettings.isDevelopmentMode &&
        featureConfig.requiredLevel === 'development';
    }

    // 非严格模式下的访问控制
    switch (featureConfig.requiredLevel) {
      case 'development':
        return userSettings.isDevelopmentMode;
      case 'internal':
        return userSettings.isInternalTesting || userSettings.isDevelopmentMode;
      default:
        return false;
    }
  }

  return false;
}

export function getVisibleRoutes(routes, userSettings) {
  return routes.filter(route => {
    if (!route.meta?.feature) return true;

    const featureConfig = FEATURE_CONFIG[route.meta.feature];
    if (!featureConfig) return false;

    // 在严格模式下，只显示可访问的路由
    if (userSettings.isStrictMode) {
      return checkFeatureAccess(featureConfig, userSettings);
    }

    return true;
  }).map(route => ({
    ...route,
    accessible: !route.meta?.feature || checkFeatureAccess(
      FEATURE_CONFIG[route.meta.feature],
      userSettings
    )
  }));
}
