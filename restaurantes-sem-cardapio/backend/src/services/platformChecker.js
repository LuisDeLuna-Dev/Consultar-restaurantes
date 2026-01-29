import axios from 'axios';

const platforms = [
  {
    name: 'iFood',
    searchUrl: (query) => `https://www.ifood.com.br/busca?q=${encodeURIComponent(query)}`,
    indicator: 'ifood.com.br'
  },
  {
    name: 'Rappi',
    searchUrl: (query) => `https://www.rappi.com.br/search?query=${encodeURIComponent(query)}`,
    indicator: 'rappi.com.br'
  },
  {
    name: 'Uber Eats',
    searchUrl: (query) => `https://www.ubereats.com/br/search?q=${encodeURIComponent(query)}`,
    indicator: 'ubereats.com'
  }
];

export async function isOnDeliveryPlatforms(name, address) {
  const city = extractCity(address);
  const searchQuery = `${name} ${city}`.trim();

  try {
    const checks = await Promise.all(
      platforms.map(platform => checkPlatform(platform, searchQuery, name))
    );

    const foundOnPlatforms = checks.filter(Boolean);

    if (foundOnPlatforms.length > 0) {
      console.log(`  → Encontrado em: ${foundOnPlatforms.join(', ')}`);
      return true;
    }

    return false;

  } catch (error) {
    console.warn(`  → Erro ao verificar plataformas: ${error.message}`);
    return false;
  }
}

async function checkPlatform(platform, query, name) {
  try {
    const response = await axios.get(platform.searchUrl(query), {
      timeout: 5000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      maxRedirects: 5
    });

    const content = response.data;
    const contentLower = content.toLowerCase();
    const normalizedName = name.toLowerCase().replace(/[^\w\s]/g, '');
    const nameSlug = normalizedName.replace(/\s+/g, '-');

    const indicators = [
      content.includes(`"name":"${name}"`),
      content.includes(`"title":"${name}"`),

      contentLower.includes('restaurant-card') && contentLower.includes(normalizedName),
      contentLower.includes('merchant-card') && contentLower.includes(normalizedName),
      contentLower.includes('store-card') && contentLower.includes(normalizedName),

      content.match(new RegExp(`/restaurante/${nameSlug}`, 'i')),
      content.match(new RegExp(`/store/${nameSlug}`, 'i')),
      content.match(new RegExp(`/restaurant/${nameSlug}`, 'i')),
      content.match(new RegExp(`merchant/${nameSlug}`, 'i')),

      content.match(new RegExp(`data-testid="merchant.*${normalizedName.substring(0, 10)}"`, 'i')),
      content.match(new RegExp(`store.*id.*${normalizedName.substring(0, 8)}`, 'i'))
    ];

    const hasRealIndicator = indicators.some(indicator => indicator);

    if (hasRealIndicator) {
      return platform.name;
    }

    return null;

  } catch (error) {
    return null;
  }
}

function extractCity(address) {
  if (!address) return '';

  const parts = address.split(',');

  if (parts.length >= 2) {
    const cityPart = parts[parts.length - 2].trim();
    return cityPart.split('-')[0].trim();
  }

  return parts[0]?.trim() || '';
}
