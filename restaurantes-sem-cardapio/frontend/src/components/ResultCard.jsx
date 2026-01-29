import { useState } from 'react';
import { isPlaceContacted, togglePlaceContacted } from '../utils/contactedPlaces';

function ResultCard({ place }) {
  const [expanded, setExpanded] = useState(false);
  const [contacted, setContacted] = useState(isPlaceContacted(place));

  const handleToggleContacted = () => {
    togglePlaceContacted(place);
    setContacted(!contacted);
  };

  const googleMapsUrl = place.location
    ? `https://www.google.com/maps/search/?api=1&query=${place.location.lat},${place.location.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.address)}`;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`full-${i}`} className="text-yellow-400">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">★</span>);
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-300">★</span>);
    }
    return stars;
  };

  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all ${contacted ? 'opacity-60 border-2 border-gray-400' : ''}`}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-800 flex-1">{place.name}</h3>
          <div className="flex flex-col gap-1 ml-2">
            {place.status === 'tem_cardapio' ? (
              <span className="bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded whitespace-nowrap">
                TEM CARDÁPIO
              </span>
            ) : place.status === 'plataforma_menu' ? (
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded whitespace-nowrap">
                {place.menuPlatform}
              </span>
            ) : (
              <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded whitespace-nowrap">
                SEM CARDÁPIO
              </span>
            )}
            {contacted && (
              <span className="bg-gray-600 text-white text-xs font-semibold px-2 py-1 rounded whitespace-nowrap text-center">
                ✓ CONTATADO
              </span>
            )}
          </div>
        </div>

        <div className="mb-3">
          <div className="flex items-center mb-1">
            <span className="text-sm">
              {renderStars(place.rating || 0)}
            </span>
            <span className="text-sm text-gray-600 ml-2">
              {place.rating ? place.rating.toFixed(1) : 'N/A'}
              {place.totalRatings > 0 && ` (${place.totalRatings})`}
            </span>
          </div>
        </div>

        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <p className="flex items-start">
            <span className="mr-2">📍</span>
            <span>{place.address}</span>
          </p>
          {place.phone && (
            <p className="flex items-center">
              <span className="mr-2">📞</span>
              <span>{place.phone}</span>
            </p>
          )}
          {place.socialMedia && (place.socialMedia.instagram || place.socialMedia.facebook) && (
            <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
              {place.socialMedia.instagram && (
                <a
                  href={place.socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-pink-600 hover:text-pink-700 font-medium text-xs"
                >
                  <span>📷</span> Instagram
                </a>
              )}
              {place.socialMedia.facebook && (
                <a
                  href={place.socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium text-xs"
                >
                  <span>👤</span> Facebook
                </a>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded text-center transition-colors"
            >
              Ver no Maps
            </a>
            <button
              onClick={() => setExpanded(!expanded)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm font-semibold py-2 px-4 rounded transition-colors"
            >
              {expanded ? 'Menos' : 'Detalhes'}
            </button>
          </div>
          <button
            onClick={handleToggleContacted}
            className={`w-full text-sm font-semibold py-2 px-4 rounded transition-colors ${
              contacted
                ? 'bg-gray-500 hover:bg-gray-600 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {contacted ? '✓ Contatado - Clique para desmarcar' : 'Marcar como Contatado'}
          </button>
        </div>

        {expanded && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h4 className="font-semibold text-gray-700 mb-2">Informações:</h4>
            {place.status === 'tem_cardapio' ? (
              <>
                <div className="bg-red-50 border border-red-200 rounded p-3 mb-2">
                  <p className="text-sm text-red-800 font-semibold">
                    ✓ Já possui cardápio online em plataformas de delivery ou redes sociais
                  </p>
                </div>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Encontrado em iFood, Rappi, Uber Eats ou similar</li>
                  <li>• OU tem cardápio disponível em redes sociais</li>
                </ul>
              </>
            ) : place.status === 'plataforma_menu' ? (
              <>
                <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-2">
                  <p className="text-sm text-blue-800 font-semibold">
                    📱 Usa <strong>{place.menuPlatform}</strong> para cardápio digital
                  </p>
                </div>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>✓ Não está em iFood, Rappi ou Uber Eats</li>
                  <li>✓ Usa plataforma de cardápio digital apenas</li>
                  <li>💡 Oportunidade: pode não estar em delivery ainda</li>
                </ul>
              </>
            ) : (
              <>
                <div className="bg-green-50 border border-green-200 rounded p-3 mb-2">
                  <p className="text-sm text-green-800 font-semibold">
                    💡 Sem presença digital detectada
                  </p>
                </div>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>✓ Não encontrado em plataformas de delivery</li>
                  <li>✓ Sem cardápio digital detectado</li>
                  <li>✓ Sem menu em redes sociais</li>
                  <li>🎯 Grande oportunidade para digitalização!</li>
                </ul>
              </>
            )}
            <p className="text-xs text-gray-500 mt-3 italic">
              {place.reason}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResultCard;
