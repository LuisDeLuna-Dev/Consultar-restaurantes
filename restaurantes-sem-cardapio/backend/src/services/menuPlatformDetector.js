import axios from 'axios';
import * as cheerio from 'cheerio';

const menuPlatforms = [
  {
    name: 'Anotaí',
    domains: ['anotai.com.br', 'anotaí.com.br'],
    indicators: ['anotai.com.br', 'anotaí']
  },
  {
    name: 'Goomer',
    domains: ['goomer.app', 'goomer.com.br'],
    indicators: ['goomer.app', 'goomer']
  },
  {
    name: 'Cardápio Web',
    domains: ['cardapioweb.com', 'cardapioweb.com.br'],
    indicators: ['cardapioweb']
  },
  {
    name: 'Menu Digital',
    domains: ['menudigital.app', 'menudigital.com.br'],
    indicators: ['menudigital']
  },
  {
    name: 'QRato',
    domains: ['qrato.com.br'],
    indicators: ['qrato.com.br', 'qrato']
  },
  {
    name: 'Pedido Pago',
    domains: ['pedidopago.com.br'],
    indicators: ['pedidopago']
  },
  {
    name: 'DeLeve',
    domains: ['deleve.com.br'],
    indicators: ['deleve.com.br']
  },
  {
    name: 'Cardápio Digital',
    domains: ['cardapiodigital.com.br', 'cardapiodigital.app'],
    indicators: ['cardapiodigital', 'cardápio digital']
  },
  {
    name: 'Menu Online',
    domains: ['menuonline.com.br'],
    indicators: ['menuonline']
  }
];

export async function detectMenuPlatform(websiteUrl, placeName) {
  if (!websiteUrl) {
    return null;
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

    for (const platform of menuPlatforms) {
      const hasLinkToPlatform = platform.domains.some(domain =>
        $(`a[href*="${domain}"]`).length > 0
      );

      if (hasLinkToPlatform) {
        console.log(`  → Encontrado link para ${platform.name}`);
        return platform.name;
      }

      const pageText = $('body').text().toLowerCase();
      const hasTextIndicator = platform.indicators.some(indicator =>
        pageText.includes(indicator.toLowerCase())
      );

      if (hasTextIndicator) {
        console.log(`  → Detectado ${platform.name} no texto`);
        return platform.name;
      }

      const urlLower = websiteUrl.toLowerCase();
      const isHostedOnPlatform = platform.domains.some(domain =>
        urlLower.includes(domain)
      );

      if (isHostedOnPlatform) {
        console.log(`  → Website hospedado no ${platform.name}`);
        return platform.name;
      }
    }

    return null;

  } catch (error) {
    console.warn(`  → Erro ao detectar plataforma: ${error.message}`);
    return null;
  }
}

export async function searchMenuPlatformOnline(placeName) {
  const searchTerms = [
    ...menuPlatforms.flatMap(p => p.domains.map(d => `${placeName} ${d}`))
  ];

  for (const platform of menuPlatforms) {
    for (const domain of platform.domains) {
      try {
        const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(placeName + ' ' + domain)}`;

        const response = await axios.get(searchUrl, {
          timeout: 3000,
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
          }
        });

        if (response.data.toLowerCase().includes(domain)) {
          console.log(`  → ${placeName} pode estar no ${platform.name}`);
          return platform.name;
        }
      } catch (error) {
        continue;
      }
    }
  }

  return null;
}
