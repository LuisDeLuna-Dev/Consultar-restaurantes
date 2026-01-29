import ResultCard from './ResultCard';
import { isPlaceContacted } from '../utils/contactedPlaces';

function ResultList({ results, hideContacted = false, statusFilter = 'all' }) {
  const { total, places } = results;

  // Aplicar filtros
  const filteredPlaces = places.filter(place => {
    // Filtro de contatados
    if (hideContacted && isPlaceContacted(place)) {
      return false;
    }

    // Filtro de status
    if (statusFilter !== 'all' && place.status !== statusFilter) {
      return false;
    }

    return true;
  });

  const filteredCount = filteredPlaces.length;

  if (total === 0) {
    return (
      <div className="mt-8 text-center">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-6 py-4 rounded-lg inline-block">
          <p className="text-lg font-semibold">Nenhum estabelecimento encontrado</p>
          <p className="text-sm mt-2">
            Nenhum estabelecimento encontrado na região.
          </p>
        </div>
      </div>
    );
  }

  if (filteredCount === 0) {
    return (
      <div className="mt-8 text-center">
        <div className="bg-blue-100 border border-blue-400 text-blue-800 px-6 py-4 rounded-lg inline-block">
          <p className="text-lg font-semibold">Nenhum resultado com os filtros aplicados</p>
          <p className="text-sm mt-2">
            Tente ajustar os filtros para ver mais resultados.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800">
          {filteredCount} de {total} estabelecimento{total !== 1 ? 's' : ''}
        </h2>
        <p className="text-gray-600 mt-2">
          {filteredCount < total && `Mostrando resultados filtrados`}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlaces.map((place, index) => (
          <ResultCard key={`${place.name}-${place.address}-${index}`} place={place} />
        ))}
      </div>
    </div>
  );
}

export default ResultList;
