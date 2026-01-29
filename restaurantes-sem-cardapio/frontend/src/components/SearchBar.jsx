import { useState } from 'react';

function SearchBar({ onSearch, loading }) {
  const [location, setLocation] = useState('');
  const [type, setType] = useState('todos');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (location.trim()) {
      onSearch(location, type);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="location">
            Cidade ou Bairro
          </label>
          <input
            id="location"
            type="text"
            className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: São Paulo - Vila Madalena"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="type">
            Tipo de Estabelecimento
          </label>
          <select
            id="type"
            className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={type}
            onChange={(e) => setType(e.target.value)}
            disabled={loading}
          >
            <option value="todos">Todos</option>
            <option value="restaurant">Restaurantes</option>
            <option value="lanchonete">Lanchonetes</option>
            <option value="doceria">Docerias</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded focus:outline-none focus:shadow-outline transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          disabled={loading || !location.trim()}
        >
          {loading ? 'Buscando...' : 'Buscar Estabelecimentos'}
        </button>
      </form>
    </div>
  );
}

export default SearchBar;
