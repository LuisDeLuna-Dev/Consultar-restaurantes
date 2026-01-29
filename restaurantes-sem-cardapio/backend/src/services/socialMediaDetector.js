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
  console.log(`\n  🔍 INSTAGRAM - Testando ${possibleUsernames.length} variações para: "${placeName}"`);

  for (let i = 0; i < possibleUsernames.length; i++) {
    const username = possibleUsernames[i];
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
        console.log(`\n  ✅ ENCONTRADO! Instagram: @${username}`);
        console.log(`     URL: ${url}\n`);
        return url;
      }
    } catch (error) {
      if (error.response?.status === 404) {
        console.log(`    ${i + 1}/${possibleUsernames.length} ✗ @${username} - não existe`);
      } else if (error.code === 'ECONNABORTED') {
        console.log(`    ${i + 1}/${possibleUsernames.length} ⏱️ @${username} - timeout`);
      } else {
        console.log(`    ${i + 1}/${possibleUsernames.length} ⚠️ @${username} - erro: ${error.message}`);
      }
      continue;
    }
  }

  console.log(`  ❌ Nenhum perfil do Instagram encontrado para "${placeName}"\n`);
  return null;
}

async function detectFacebook(placeName) {
  const possibleUsernames = generatePossibleUsernames(placeName);
  console.log(`\n  🔍 FACEBOOK - Testando ${possibleUsernames.length} variações para: "${placeName}"`);

  for (let i = 0; i < possibleUsernames.length; i++) {
    const username = possibleUsernames[i];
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
        console.log(`\n  ✅ ENCONTRADO! Facebook: ${username}`);
        console.log(`     URL: ${url}\n`);
        return url;
      }
    } catch (error) {
      if (error.response?.status === 404) {
        console.log(`    ${i + 1}/${possibleUsernames.length} ✗ ${username} - não existe`);
      } else if (error.code === 'ECONNABORTED') {
        console.log(`    ${i + 1}/${possibleUsernames.length} ⏱️ ${username} - timeout`);
      } else {
        console.log(`    ${i + 1}/${possibleUsernames.length} ⚠️ ${username} - erro: ${error.message}`);
      }
      continue;
    }
  }

  console.log(`  ❌ Nenhuma página do Facebook encontrada para "${placeName}"\n`);
  return null;
}

function generatePossibleUsernames(placeName) {
  const normalized = normalizeUsername(placeName);
  const withoutSpaces = normalized.replace(/\s+/g, '');

  const words = placeName.toLowerCase().split(/\s+/);
  const firstWord = normalizeUsername(words[0]);
  const lastWord = words.length > 1 ? normalizeUsername(words[words.length - 1]) : '';

  const firstTwoWords = words.length >= 2
    ? normalizeUsername(words[0] + words[1])
    : withoutSpaces;

  // Remover palavras comuns de tipos de estabelecimento
  const commonWords = ['restaurante', 'pizzaria', 'lanchonete', 'padaria', 'doceria', 'confeitaria', 'bar', 'cafe', 'cafeteria', 'hamburgueria', 'churrascaria', 'cantina'];
  const filteredWords = words.filter(word => !commonWords.includes(normalizeUsername(word)));
  const withoutCommonWords = filteredWords.map(w => normalizeUsername(w)).join('');

  // Pegar apenas palavras significativas (substantivos próprios, geralmente com maiúscula)
  const capitalWords = placeName.split(/\s+/).filter(word => word[0] === word[0].toUpperCase() && word.length > 2);
  const onlyCapitalWords = capitalWords.map(w => normalizeUsername(w)).join('');

  // Últimas 2 palavras (muitas vezes o nome real vem no final)
  const lastTwoWords = words.length >= 2
    ? normalizeUsername(words[words.length - 2] + words[words.length - 1])
    : withoutSpaces;

  const variations = [
    withoutSpaces,                      // pizzariabellanapoli
    withoutCommonWords,                 // bellanapoli (sem "pizzaria")
    onlyCapitalWords,                   // bellanapoli (apenas palavras com maiúscula)
    firstWord,                          // pizzaria
    firstTwoWords,                      // pizzariabella
    lastTwoWords,                       // bellanapoli (últimas 2 palavras)
    lastWord,                           // napoli
    firstWord + lastWord,               // pizzarianapoli
    firstWord + '_' + lastWord,         // pizzaria_napoli
    withoutCommonWords + 'oficial',     // bellanapolioficial
    withoutCommonWords + '_oficial',    // bellanapoli_oficial
    withoutSpaces + 'oficial',          // pizzariabellanapolis + oficial
    withoutSpaces + '_oficial',
    withoutSpaces + '.oficial',
    normalized.replace(/\s+/g, '_'),    // pizzaria_bella_napoli
    normalized.replace(/\s+/g, '.'),    // pizzaria.bella.napoli
    withoutCommonWords.replace(/\s+/g, '_'), // bella_napoli
    withoutCommonWords.replace(/\s+/g, '.'), // bella.napoli
    firstWord + 'oficial',
    firstWord + '_oficial',
    lastWord + 'oficial',               // napolioficial
    withoutSpaces + 'br',
    withoutSpaces + '_br',
    withoutCommonWords + 'br',
    firstWord + 'br',
    withoutSpaces + '_',
    '_' + withoutSpaces,
    withoutSpaces.substring(0, 15),
    withoutCommonWords.substring(0, 15)
  ];

  const unique = [...new Set(variations)].filter(v => v && v.length >= 3);

  console.log(`    📝 Variações geradas (${unique.length} total):`);
  unique.slice(0, 15).forEach((v, i) => {
    console.log(`       ${i + 1}. @${v}`);
  });
  if (unique.length > 15) {
    console.log(`       ... e mais ${unique.length - 15} variações`);
  }

  return unique.slice(0, 15);
}
