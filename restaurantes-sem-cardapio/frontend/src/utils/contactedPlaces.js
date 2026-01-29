// Gerenciamento de restaurantes contatados usando LocalStorage

const STORAGE_KEY = 'contacted_places';

// Gerar ID único para um estabelecimento
export function getPlaceId(place) {
  return `${place.name}-${place.address}`.toLowerCase().replace(/\s+/g, '-');
}

// Obter todos os restaurantes contatados
export function getContactedPlaces() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Erro ao ler restaurantes contatados:', error);
    return {};
  }
}

// Verificar se um restaurante foi contatado
export function isPlaceContacted(place) {
  const contacted = getContactedPlaces();
  const placeId = getPlaceId(place);
  return !!contacted[placeId];
}

// Marcar restaurante como contatado
export function markPlaceAsContacted(place) {
  const contacted = getContactedPlaces();
  const placeId = getPlaceId(place);

  contacted[placeId] = {
    name: place.name,
    address: place.address,
    contactedAt: new Date().toISOString()
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacted));
    return true;
  } catch (error) {
    console.error('Erro ao salvar restaurante contatado:', error);
    return false;
  }
}

// Desmarcar restaurante como contatado
export function unmarkPlaceAsContacted(place) {
  const contacted = getContactedPlaces();
  const placeId = getPlaceId(place);

  delete contacted[placeId];

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacted));
    return true;
  } catch (error) {
    console.error('Erro ao remover restaurante contatado:', error);
    return false;
  }
}

// Alternar status de contato
export function togglePlaceContacted(place) {
  if (isPlaceContacted(place)) {
    return unmarkPlaceAsContacted(place);
  } else {
    return markPlaceAsContacted(place);
  }
}

// Limpar todos os registros
export function clearAllContacted() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Erro ao limpar restaurantes contatados:', error);
    return false;
  }
}

// Exportar dados para backup
export function exportContactedPlaces() {
  const contacted = getContactedPlaces();
  const data = JSON.stringify(contacted, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `restaurantes-contatados-${new Date().toISOString().split('T')[0]}.json`;
  a.click();

  URL.revokeObjectURL(url);
}
