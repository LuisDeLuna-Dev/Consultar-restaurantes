function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center mt-12">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
      <p className="mt-4 text-gray-600 font-medium">Buscando estabelecimentos...</p>
      <p className="mt-2 text-gray-500 text-sm">Isso pode levar alguns segundos</p>
    </div>
  );
}

export default LoadingSpinner;
