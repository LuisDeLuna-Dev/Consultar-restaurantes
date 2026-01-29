import { useState } from 'react';
import SearchBar from './components/SearchBar';
import ResultList from './components/ResultList';
import LoadingSpinner from './components/LoadingSpinner';
import { searchPlaces } from './services/api';
import { clearAllContacted, exportContactedPlaces } from './utils/contactedPlaces';

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hideContacted, setHideContacted] = useState(false);
  const [showStatusFilter, setShowStatusFilter] = useState('all'); // 'all', 'sem_cardapio', 'plataforma_menu', 'tem_cardapio'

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

        {results && !loading && (
          <div className="mt-6 bg-white rounded-lg shadow-md p-4">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex flex-col gap-2">
                <h3 className="text-sm font-semibold text-gray-700">Filtros:</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setShowStatusFilter('all')}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                      showStatusFilter === 'all'
                        ? 'bg-gray-800 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Todos
                  </button>
                  <button
                    onClick={() => setShowStatusFilter('sem_cardapio')}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                      showStatusFilter === 'sem_cardapio'
                        ? 'bg-green-600 text-white'
                        : 'bg-green-100 text-green-800 hover:bg-green-200'
                    }`}
                  >
                    Sem Cardápio
                  </button>
                  <button
                    onClick={() => setShowStatusFilter('plataforma_menu')}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                      showStatusFilter === 'plataforma_menu'
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                    }`}
                  >
                    Plataforma de Menu
                  </button>
                  <button
                    onClick={() => setShowStatusFilter('tem_cardapio')}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                      showStatusFilter === 'tem_cardapio'
                        ? 'bg-red-600 text-white'
                        : 'bg-red-100 text-red-800 hover:bg-red-200'
                    }`}
                  >
                    Tem Cardápio
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hideContacted}
                    onChange={(e) => setHideContacted(e.target.checked)}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Ocultar já contatados
                  </span>
                </label>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      if (confirm('Tem certeza que deseja limpar todos os registros de contato?')) {
                        clearAllContacted();
                        window.location.reload();
                      }
                    }}
                    className="px-3 py-1 bg-orange-500 hover:bg-orange-600 text-white text-xs rounded transition-colors"
                  >
                    Limpar Contatados
                  </button>
                  <button
                    onClick={exportContactedPlaces}
                    className="px-3 py-1 bg-indigo-500 hover:bg-indigo-600 text-white text-xs rounded transition-colors"
                  >
                    Exportar Lista
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {loading && <LoadingSpinner />}

        {error && (
          <div className="mt-8 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            <strong className="font-bold">Erro: </strong>
            <span>{error}</span>
          </div>
        )}

        {results && !loading && (
          <ResultList
            results={results}
            hideContacted={hideContacted}
            statusFilter={showStatusFilter}
          />
        )}
      </div>
    </div>
  );
}

export default App;
