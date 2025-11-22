import { Play, Volume2 } from 'lucide-react';

export function MultimediaSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-[#9C0666] to-[#7d0552]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Descubre Lolis Store
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group">
            <div className="relative h-64">
              <img
                src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg"
                alt="Colección Lolis Store"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                <p className="text-white font-semibold p-4">Nuestra Colección</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group cursor-pointer">
            <div className="relative h-64 bg-gray-900">
              <img
                src="https://images.pexels.com/photos/1375736/pexels-photo-1375736.jpeg"
                alt="Video presentación"
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-[#9C0666] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                  <Play size={32} className="text-white ml-1" fill="white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <p className="text-white font-semibold">Video Presentación</p>
                <p className="text-white/80 text-sm">Conoce nuestra historia</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group cursor-pointer">
            <div className="relative h-64 bg-gradient-to-br from-[#9C0666] to-[#7d0552] flex flex-col items-center justify-center p-6 text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Volume2 size={40} className="text-white" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Podcast Lolis</h3>
              <p className="text-white/90 text-sm">Escucha nuestro podcast sobre moda y estilo</p>
              <div className="mt-4">
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div
                      key={i}
                      className="w-1 bg-white/60 rounded-full animate-pulse"
                      style={{
                        height: `${Math.random() * 20 + 20}px`,
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
            <div className="relative h-64 bg-gradient-to-br from-pink-100 to-purple-100 flex flex-col items-center justify-center p-6 text-center">
              <div className="mb-4 animate-bounce">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 100 100"
                  className="text-[#9C0666]"
                  fill="currentColor"
                >
                  <path d="M50 20 L60 35 L77 38 L63.5 51 L67 68 L50 60 L33 68 L36.5 51 L23 38 L40 35 Z">
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="0 50 50"
                      to="360 50 50"
                      dur="3s"
                      repeatCount="indefinite"
                    />
                  </path>
                </svg>
              </div>
              <blockquote className="text-[#9C0666] font-bold text-lg italic">
                "La moda es arte y tú eres la obra maestra"
              </blockquote>
              <p className="text-gray-600 text-sm mt-2">- Lolis Store</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
