import axios from 'axios';

const typeMapping = {
  'restaurant': {
    amenity: ['restaurant', 'fast_food'],
    shop: []
  },
  'lanchonete': {
    amenity: ['cafe', 'fast_food', 'bar'],
    shop: []
  },
  'doceria': {
    amenity: ['cafe'],
    shop: ['confectionery', 'pastry', 'bakery', 'chocolate']
  },
  'todos': {
    amenity: ['restaurant', 'fast_food', 'cafe', 'bar'],
    shop: ['confectionery', 'pastry', 'bakery', 'chocolate']
  }
};

export async function searchPlaces(location, type = 'restaurant') {
  try {
    console.log(`🌍 Buscando coordenadas para: ${location}`);

    const coordinates = await geocodeLocation(location);

    if (!coordinates) {
      console.warn('⚠️  Não foi possível encontrar a localização. Usando dados de exemplo.');
      return getMockPlaces(location);
    }

    console.log(`📍 Coordenadas encontradas: ${coordinates.lat}, ${coordinates.lon}`);

    const categories = typeMapping[type.toLowerCase()] || typeMapping['restaurant'];
    const places = await searchNearbyPlaces(coordinates, categories, location);

    console.log(`✅ Encontrados ${places.length} estabelecimentos`);

    return places.slice(0, 20);

  } catch (error) {
    console.error('Erro ao buscar estabelecimentos:', error.message);
    return getMockPlaces(location);
  }
}

async function geocodeLocation(location) {
  try {
    const response = await axios.get('https://nominatim.openstreetmap.org/search', {
      params: {
        q: location,
        format: 'json',
        limit: 1,
        countrycodes: 'br'
      },
      headers: {
        'User-Agent': 'RestaurantFinder/1.0'
      }
    });

    if (response.data && response.data.length > 0) {
      return {
        lat: parseFloat(response.data[0].lat),
        lon: parseFloat(response.data[0].lon)
      };
    }

    return null;
  } catch (error) {
    console.error('Erro ao geocodificar localização:', error.message);
    return null;
  }
}

async function searchNearbyPlaces(coordinates, categories, location) {
  try {
    const radius = 2000;

    // Buscar por amenity (restaurantes, cafés, etc) - tanto node quanto way
    const amenityFilters = categories.amenity.flatMap(amenity => [
      `node["amenity"="${amenity}"](around:${radius},${coordinates.lat},${coordinates.lon});`,
      `way["amenity"="${amenity}"](around:${radius},${coordinates.lat},${coordinates.lon});`
    ]).join('\n');

    // Buscar por shop (lojas de doces, confeitarias, etc) - tanto node quanto way
    const shopFilters = categories.shop.flatMap(shop => [
      `node["shop"="${shop}"](around:${radius},${coordinates.lat},${coordinates.lon});`,
      `way["shop"="${shop}"](around:${radius},${coordinates.lat},${coordinates.lon});`
    ]).join('\n');

    const allFilters = [amenityFilters, shopFilters].filter(f => f).join('\n');

    const overpassQuery = `
      [out:json][timeout:25];
      (
        ${allFilters}
      );
      out center;
    `;

    const response = await axios.post(
      'https://overpass-api.de/api/interpreter',
      overpassQuery,
      {
        headers: {
          'Content-Type': 'text/plain'
        },
        timeout: 30000
      }
    );

    if (!response.data || !response.data.elements) {
      return [];
    }

    const places = response.data.elements
      .filter(element => element.tags && element.tags.name)
      .map(element => {
        const tags = element.tags;

        // Para 'way', usar center.lat e center.lon; para 'node', usar lat e lon
        const lat = element.lat || element.center?.lat;
        const lon = element.lon || element.center?.lon;

        return {
          id: element.id.toString(),
          name: tags.name,
          address: formatAddress(tags, location),
          rating: 0,
          totalRatings: 0,
          types: [tags.amenity || tags.shop || 'food'],
          location: {
            lat: lat,
            lng: lon
          },
          website: tags.website || tags['contact:website'] || null,
          phone: tags.phone || tags['contact:phone'] || null
        };
      })
      .filter(place => place.location.lat && place.location.lng); // Filtrar apenas lugares com coordenadas válidas

    return places;

  } catch (error) {
    console.error('Erro ao buscar no OpenStreetMap:', error.message);
    return [];
  }
}

function formatAddress(tags, location) {
  const parts = [];

  if (tags['addr:street']) {
    parts.push(tags['addr:street']);
  }
  if (tags['addr:housenumber']) {
    parts.push(tags['addr:housenumber']);
  }
  if (tags['addr:neighbourhood']) {
    parts.push(tags['addr:neighbourhood']);
  }
  if (tags['addr:city']) {
    parts.push(tags['addr:city']);
  } else {
    parts.push(location);
  }

  return parts.length > 0 ? parts.join(', ') : location;
}

function getMockPlaces(location) {
  return [
    {
      id: 'mock1',
      name: 'Restaurante do João',
      address: `Rua das Flores, 123 - ${location}`,
      rating: 4.5,
      totalRatings: 120,
      types: ['restaurant', 'food'],
      location: { lat: -23.5505, lng: -46.6333 },
      website: null,
      phone: '(11) 98765-4321'
    },
    {
      id: 'mock2',
      name: 'Lanchonete da Maria',
      address: `Av. Principal, 456 - ${location}`,
      rating: 4.2,
      totalRatings: 85,
      types: ['cafe', 'food'],
      location: { lat: -23.5506, lng: -46.6334 },
      website: null,
      phone: '(11) 91234-5678'
    },
    {
      id: 'mock3',
      name: 'Doceria Doce Sabor',
      address: `Rua dos Bolos, 789 - ${location}`,
      rating: 4.8,
      totalRatings: 200,
      types: ['bakery', 'food'],
      location: { lat: -23.5507, lng: -46.6335 },
      website: 'https://example.com',
      phone: '(11) 99876-5432'
    },
    {
      id: 'mock4',
      name: 'Pizzaria Família',
      address: `Rua da Pizza, 321 - ${location}`,
      rating: 4.0,
      totalRatings: 50,
      types: ['restaurant', 'food'],
      location: { lat: -23.5508, lng: -46.6336 },
      website: null,
      phone: null
    },
    {
      id: 'mock5',
      name: 'Açaí do Bairro',
      address: `Av. Central, 654 - ${location}`,
      rating: 4.3,
      totalRatings: 95,
      types: ['cafe', 'food'],
      location: { lat: -23.5509, lng: -46.6337 },
      website: null,
      phone: '(11) 97777-8888'
    }
  ];
}
