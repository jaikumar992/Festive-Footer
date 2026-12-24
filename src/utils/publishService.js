/**
 * Simulated theme publishing service for the frontend prototype.
 *
 * Future Shopify integration can swap `publishFooterTheme` to update
 * an app embed block's shop metafield or Theme API configuration
 * while keeping the UI confirmation flow unchanged.
 */

import { STORAGE_KEYS, writeStorage } from './storage';
import { deepClone } from './helpers';

export async function publishFooterTheme(themeConfig, { storeName = 'Aura Goods Co.' } = {}) {
  // Small simulated async delay so loading states feel realistic
  await new Promise((resolve) => setTimeout(resolve, 260));

  const payload = {
    ...deepClone(themeConfig),
    appliedAt: new Date().toISOString(),
    appliedTarget: 'demo-storefront',
    appliedStoreName: storeName,
  };

  const result = writeStorage(STORAGE_KEYS.ACTIVE_THEME, payload);
  if (!result.ok) {
    return { ok: false, error: result.error };
  }

  return {
    ok: true,
    appliedTheme: payload,
    message: `Applied "${payload.templateName}" to your demo storefront (${storeName}).`,
  };
}
