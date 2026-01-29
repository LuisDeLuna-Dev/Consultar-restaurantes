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

    const allPlaces = [];

    for (const place of places) {
      console.log(`\n🔎 Verificando: ${place.name}`);

      const menuInfo = await hasOnlineMenu(place);

      // Detecção de redes sociais desabilitada
      // const socialMedia = await detectSocialMedia(place.name);

      // Determinar status do cardápio
      let status = 'sem_cardapio';
      let reason = 'Sem cardápio online detectado';

      if (menuInfo.hasMenu) {
        status = 'tem_cardapio';
        reason = 'Tem cardápio em plataforma de delivery ou redes sociais';
      } else if (menuInfo.platform) {
        status = 'plataforma_menu';
        reason = `Usa ${menuInfo.platform} para cardápio`;
      }

      allPlaces.push({
        ...place,
        status: status,
        menuPlatform: menuInfo.platform,
        socialMedia: null, // Desabilitado
        reason: reason
      });

      // Log do resultado
      if (menuInfo.hasMenu) {
        console.log(`  ℹ️ ${place.name} - TEM cardápio online (delivery/redes sociais)`);
      } else if (menuInfo.platform) {
        console.log(`  ℹ️ ${place.name} - Usa ${menuInfo.platform}`);
      } else {
        console.log(`  ℹ️ ${place.name} - SEM cardápio online`);
      }
    }

    console.log(`\n📊 Total de estabelecimentos: ${allPlaces.length}`);
    console.log(`   - Com delivery/redes sociais: ${allPlaces.filter(p => p.status === 'tem_cardapio').length}`);
    console.log(`   - Com plataforma de menu: ${allPlaces.filter(p => p.status === 'plataforma_menu').length}`);
    console.log(`   - Sem cardápio: ${allPlaces.filter(p => p.status === 'sem_cardapio').length}`);

    res.json({
      total: allPlaces.length,
      places: allPlaces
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
