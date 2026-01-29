import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export async function searchPlaces(location, type = 'restaurant') {
  try {
    const response = await axios.get(`${API_BASE_URL}/search`, {
      params: { location, type }
    });
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar estabelecimentos:', error);
    throw error;
  }
}
