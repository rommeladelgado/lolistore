import { Facebook, Instagram, Music } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#9C0666] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <img src="https://i.imgur.com/1vEdA15.png" />
              </div>
              <h3 className="text-2xl font-bold">Lolis Store</h3>
            </div>
            <p className="text-white/80">
              Tu destino de moda femenina en Nicaragua. Encuentra las últimas tendencias y estilos
              únicos que te harán brillar.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Categorías</h4>
            <ul className="space-y-2 text-white/80">
              <li>
                <a href="#pantalones" className="hover:text-white transition-colors">
                  Pantalones
                </a>
              </li>
              <li>
                <a href="#blusas" className="hover:text-white transition-colors">
                  Blusas
                </a>
              </li>
              <li>
                <a href="#vestidos" className="hover:text-white transition-colors">
                  Vestidos
                </a>
              </li>
              <li>
                <a href="#faldas" className="hover:text-white transition-colors">
                  Faldas
                </a>
              </li>
              <li>
                <a href="#conjuntos" className="hover:text-white transition-colors">
                  Conjuntos
                </a>
              </li>
              <li>
                <a href="#nueva-coleccion" className="hover:text-white transition-colors">
                  Nueva Colección
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Síguenos</h4>
            <p className="text-white/80 mb-4">
              Mantente al día con nuestras últimas colecciones y ofertas exclusivas
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/share/1Cd13q5Dom/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
              <a
                href="https://www.instagram.com/lolisstore_nic?igsh=Z3p3NmRkczJocWxn"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://www.tiktok.com/@lolisstore?_t=ZM-90c1Csj0g48&_r=1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                aria-label="TikTok"
              >
                <Music size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-white/60">
          <p>&copy; {new Date().getFullYear()} Lolis Store. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
