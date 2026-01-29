import axios from 'axios';

export async function hasMenuOnSocial(name) {
  try {
    const results = await Promise.allSettled([
      checkInstagram(name),
      checkFacebook(name)
    ]);

    const instagramResult = results[0].status === 'fulfilled' ? results[0].value : false;
    const facebookResult = results[1].status === 'fulfilled' ? results[1].value : false;

    if (instagramResult || facebookResult) {
      return true;
    }

    return false;

  } catch (error) {
    console.warn(`  → Erro ao verificar redes sociais: ${error.message}`);
    return false;
  }
}

async function checkInstagram(name) {
  try {
    const username = normalizeUsername(name);
    const url = `https://www.instagram.com/${username}/`;

    const response = await axios.get(url, {
      timeout: 5000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    const content = response.data.toLowerCase();

    const specificIndicators = [
      content.includes('cardápio na bio'),
      content.includes('cardapio na bio'),
      content.includes('menu na bio'),
      content.includes('peça pelo link'),
      content.includes('peca pelo link'),
      content.includes('faça seu pedido'),
      content.includes('faca seu pedido'),

      content.includes('ifood.com.br/' + username),
      content.includes('rappi.com.br/restaurantes/'),
      content.includes('ubereats.com/br/'),

      content.match(/linktree.*cardap[ií]o/i) !== null,
      content.match(/link\.bio.*menu/i) !== null,
      content.match(/linktree.*pedidos/i) !== null
    ];

    const hasRealMenuIndicator = specificIndicators.some(indicator => indicator === true);

    if (hasRealMenuIndicator) {
      console.log(`  → Instagram tem indicadores ESPECÍFICOS de cardápio`);
      return true;
    }

    return false;

  } catch (error) {
    if (error.response?.status === 404) {
      console.log(`  → Perfil do Instagram não encontrado`);
      return false;
    }
    return false;
  }
}

async function checkFacebook(name) {
  try {
    const pageName = normalizeUsername(name);
    const url = `https://www.facebook.com/${pageName}`;

    const response = await axios.get(url, {
      timeout: 5000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    const content = response.data.toLowerCase();

    const specificIndicators = [
      content.includes('"menu"'),
      content.includes('fb://page_menu'),
      content.includes('ver cardápio'),
      content.includes('ver cardapio'),
      content.includes('nosso menu'),
      content.includes('veja nosso cardápio'),
      content.includes('veja nosso cardapio'),

      content.includes('ifood.com.br'),
      content.includes('rappi.com.br'),
      content.includes('ubereats.com'),
      content.includes('anotai.com.br')
    ];

    const hasRealMenuIndicator = specificIndicators.some(indicator => indicator === true);

    if (hasRealMenuIndicator) {
      console.log(`  → Facebook tem indicadores ESPECÍFICOS de cardápio`);
      return true;
    }

    return false;

  } catch (error) {
    return false;
  }
}

function normalizeUsername(name) {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, '');
}
