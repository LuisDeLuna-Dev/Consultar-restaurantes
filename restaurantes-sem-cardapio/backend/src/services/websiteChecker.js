import axios from 'axios';
import * as cheerio from 'cheerio';

const specificMenuKeywords = [
  'cardápio digital', 'cardapio digital',
  'cardápio online', 'cardapio online',
  'nosso cardápio', 'nosso cardapio',
  'veja nosso cardápio', 'veja nosso cardapio',
  'veja o cardápio', 'veja o cardapio',
  'faça seu pedido', 'faca seu pedido',
  'peça online', 'peca online',
  'delivery online', 'pedir online',
  'monte seu pedido', 'fazer pedido'
];

export async function hasMenuOnWebsite(websiteUrl) {
  if (!websiteUrl) {
    return false;
  }

  try {
    const response = await axios.get(websiteUrl, {
      timeout: 5000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    const html = response.data;
    const $ = cheerio.load(html);

    const hasDeliveryPlatformLink =
      $('a[href*="ifood.com"]').length > 0 ||
      $('a[href*="rappi.com"]').length > 0 ||
      $('a[href*="ubereats.com"]').length > 0 ||
      $('a[href*="anotai.com"]').length > 0 ||
      $('a[href*="goomer.app"]').length > 0 ||
      $('a[href*="pedidoonline"]').length > 0;

    if (hasDeliveryPlatformLink) {
      console.log(`  → Website tem links DIRETOS para plataformas de delivery`);
      return true;
    }

    const pageText = $('body').text().toLowerCase();

    const hasSpecificMenuKeyword = specificMenuKeywords.some(keyword =>
      pageText.includes(keyword.toLowerCase())
    );

    if (hasSpecificMenuKeyword) {
      console.log(`  → Website tem frases específicas de cardápio online`);
      return true;
    }

    return false;

  } catch (error) {
    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      console.log(`  → Website não acessível`);
      return false;
    }
    console.warn(`  → Erro ao verificar website: ${error.message}`);
    return false;
  }
}
