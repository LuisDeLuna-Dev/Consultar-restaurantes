import { hasMenuOnWebsite } from './websiteChecker.js';
import { isOnDeliveryPlatforms } from './platformChecker.js';
import { hasMenuOnSocial } from './socialMediaChecker.js';
import { detectMenuPlatform } from './menuPlatformDetector.js';

export async function hasOnlineMenu(place) {
  try {
    const checks = await Promise.allSettled([
      detectMenuPlatform(place.website, place.name),
      isOnDeliveryPlatforms(place.name, place.address),
      hasMenuOnSocial(place.name)
    ]);

    const results = checks.map((check, index) => {
      if (check.status === 'fulfilled') {
        return check.value;
      }
      console.warn(`Verificação ${index} falhou:`, check.reason);
      return null;
    });

    const [menuPlatform, isOnDeliveryPlatform, hasSocialMenu] = results;

    if (isOnDeliveryPlatform || hasSocialMenu) {
      return { hasMenu: true, platform: null };
    }

    if (menuPlatform) {
      return { hasMenu: false, platform: menuPlatform };
    }

    return { hasMenu: false, platform: null };

  } catch (error) {
    console.error('Erro ao verificar cardápio:', error.message);
    return { hasMenu: false, platform: null };
  }
}
