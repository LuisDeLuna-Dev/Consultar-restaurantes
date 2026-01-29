import ResultCard from './ResultCard';

function ResultList({ results }) {
  const { total, places } = results;

  if (total === 0) {
    return (
      <div className="mt-8 text-center">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-6 py-4 rounded-lg inline-block">
          <p className="text-lg font-semibold">Nenhum estabelecimento encontrado</p>
          <p className="text-sm mt-2">
            Todos os estabelecimentos da região já possuem cardápio online.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800">
          {total} estabelecimento{total !== 1 ? 's' : ''} sem cardápio online
        </h2>
        <p className="text-gray-600 mt-2">
          Oportunidades para digitalização
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {places.map((place) => (
          <ResultCard key={place.id} place={place} />
        ))}
      </div>
    </div>
  );
}

export default ResultList;
