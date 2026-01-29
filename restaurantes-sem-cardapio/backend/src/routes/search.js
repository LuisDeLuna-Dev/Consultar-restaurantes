import express from 'express';
import { searchPlaces } from '../services/googlePlaces.js';
import { hasOnlineMenu } from '../services/menuDetector.js';
import { detectSocialMedia } from '../services/socialMediaDetector.js';

const router = express.Router();

router.get('/search', async (req, res) => {
  try {
    const { location, type = 'restaurant' } = req.query;

    if (!location) {
      return res.status(400).json({ error: 'Localização é obrigatória' });
    }

    console.log(`🔍 Buscando estabelecimentos em: ${location}, tipo: ${type}`);

    const places = await searchPlaces(location, type);
    console.log(`✅ Encontrados ${places.length} estabelecimentos`);

    const placesWithoutMenu = [];

    for (const place of places) {
      console.log(`🔎 Verificando: ${place.name}`);

      const menuInfo = await hasOnlineMenu(place);

      if (!menuInfo.hasMenu) {
        console.log(`  → Detectando redes sociais...`);
        const socialMedia = await detectSocialMedia(place.name);

        placesWithoutMenu.push({
          ...place,
          menuPlatform: menuInfo.platform,
          socialMedia: socialMedia,
          reason: menuInfo.platform
            ? `Usa ${menuInfo.platform} para cardápio`
            : 'Sem cardápio online detectado'
        });

        if (menuInfo.platform) {
          console.log(`✓ ${place.name} - Usa ${menuInfo.platform}`);
        } else {
          console.log(`✓ ${place.name} - SEM cardápio online`);
        }
      } else {
        console.log(`✗ ${place.name} - TEM cardápio online (delivery/redes sociais)`);
      }
    }

    console.log(`\n📊 Total sem cardápio/com plataforma digital: ${placesWithoutMenu.length}/${places.length}`);

    res.json({
      total: placesWithoutMenu.length,
      places: placesWithoutMenu
    });

  } catch (error) {
    console.error('❌ Erro na busca:', error.message);
    res.status(500).json({
      error: 'Erro ao buscar estabelecimentos',
      details: error.message
    });
  }
});

export default router;
