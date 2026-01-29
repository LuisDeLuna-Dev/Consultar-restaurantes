import axios from 'axios';

function normalizeUsername(name) {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, '');
}

export async function detectSocialMedia(placeName) {
  console.log(`  🔍 Buscando redes sociais de: ${placeName}`);

  const results = {
    instagram: null,
    facebook: null
  };

  const checks = await Promise.allSettled([
    detectInstagram(placeName),
    detectFacebook(placeName)
  ]);

  if (checks[0].status === 'fulfilled' && checks[0].value) {
    results.instagram = checks[0].value;
    console.log(`  ✓ Instagram: ${checks[0].value}`);
  } else {
    console.log(`  ✗ Instagram não encontrado`);
    if (checks[0].status === 'rejected') {
      console.log(`    Erro: ${checks[0].reason?.message}`);
    }
  }

  if (checks[1].status === 'fulfilled' && checks[1].value) {
    results.facebook = checks[1].value;
    console.log(`  ✓ Facebook: ${checks[1].value}`);
  } else {
    console.log(`  ✗ Facebook não encontrado`);
    if (checks[1].status === 'rejected') {
      console.log(`    Erro: ${checks[1].reason?.message}`);
    }
  }

  return results;
}

async function detectInstagram(placeName) {
  const possibleUsernames = generatePossibleUsernames(placeName);
  console.log(`  → Tentando ${possibleUsernames.length} variações para Instagram: ${possibleUsernames.slice(0, 3).join(', ')}...`);

  for (const username of possibleUsernames) {
    try {
      const url = `https://www.instagram.com/${username}/`;

      const response = await axios.head(url, {
        timeout: 5000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
          'Accept-Encoding': 'gzip, deflate, br',
          'Connection': 'keep-alive',
          'Upgrade-Insecure-Requests': '1'
        },
        maxRedirects: 5,
        validateStatus: (status) => status === 200
      });

      if (response.status === 200) {
        console.log(`    ✓ @${username} existe!`);
        return `https://www.instagram.com/${username}/`;
      }
    } catch (error) {
      if (error.response?.status === 404) {
        console.log(`    ✗ @${username} não existe (404)`);
      } else if (error.code === 'ECONNABORTED') {
        console.log(`    ⏱️ @${username} timeout`);
      } else {
        console.log(`    ⚠️ @${username} erro: ${error.message}`);
      }
      continue;
    }
  }

  return null;
}

async function detectFacebook(placeName) {
  const possibleUsernames = generatePossibleUsernames(placeName);
  console.log(`  → Tentando ${possibleUsernames.length} variações para Facebook: ${possibleUsernames.slice(0, 3).join(', ')}...`);

  for (const username of possibleUsernames) {
    try {
      const url = `https://www.facebook.com/${username}`;

      const response = await axios.head(url, {
        timeout: 5000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
          'Accept-Encoding': 'gzip, deflate, br',
          'Connection': 'keep-alive',
          'Upgrade-Insecure-Requests': '1'
        },
        maxRedirects: 5,
        validateStatus: (status) => status === 200
      });

      if (response.status === 200) {
        console.log(`    ✓ ${username} existe!`);
        return `https://www.facebook.com/${username}`;
      }
    } catch (error) {
      if (error.response?.status === 404) {
        console.log(`    ✗ ${username} não existe (404)`);
      } else if (error.code === 'ECONNABORTED') {
        console.log(`    ⏱️ ${username} timeout`);
      } else {
        console.log(`    ⚠️ ${username} erro: ${error.message}`);
      }
      continue;
    }
  }

  return null;
}

function generatePossibleUsernames(placeName) {
  const normalized = normalizeUsername(placeName);
  const withoutSpaces = normalized.replace(/\s+/g, '');

  const variations = [
    withoutSpaces,
    withoutSpaces + 'oficial',
    withoutSpaces + '_oficial',
    withoutSpaces + '.oficial',
    withoutSpaces + 'br',
    withoutSpaces + '_br',
    normalized.replace(/\s+/g, '_'),
    normalized.replace(/\s+/g, '.')
  ];

  return [...new Set(variations)].slice(0, 5);
}
