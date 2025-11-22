export function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-pink-50 to-purple-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            Moda que te
            <span className="bg-gradient-to-r from-[#9C0666] to-[#c9088a] bg-clip-text text-transparent">
              {' '}
              define
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Descubre las últimas tendencias en ropa femenina. Estilo, calidad y comodidad en cada
            prenda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#products"
              className="px-8 py-4 bg-[#9C0666] text-white rounded-full font-semibold hover:bg-[#7d0552] transition-colors shadow-lg hover:shadow-xl"
            >
              Ver Colección
            </a>
            <a
              href="#featured"
              className="px-8 py-4 bg-white text-[#9C0666] rounded-full font-semibold hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl"
            >
              Productos Destacados
            </a>
          </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <circle cx="100" cy="100" r="80" fill="currentColor" className="text-[#9C0666]" />
        </svg>
      </div>
    </div>
  );
}
