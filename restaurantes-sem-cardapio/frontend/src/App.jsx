import { useState } from 'react';
import SearchBar from './components/SearchBar';
import ResultList from './components/ResultList';
import LoadingSpinner from './components/LoadingSpinner';
import { searchPlaces } from './services/api';

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (location, type) => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const data = await searchPlaces(location, type);
      setResults(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao buscar estabelecimentos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Encontre Restaurantes sem Cardápio Online
          </h1>
          <p className="text-gray-600">
            Descubra estabelecimentos que ainda não têm presença digital
          </p>
        </header>

        <SearchBar onSearch={handleSearch} loading={loading} />

        {loading && <LoadingSpinner />}

        {error && (
          <div className="mt-8 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            <strong className="font-bold">Erro: </strong>
            <span>{error}</span>
          </div>
        )}

        {results && !loading && (
          <ResultList results={results} />
        )}
      </div>
    </div>
  );
}

export default App;
