import { ShoppingCart, User, LogOut, Package } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

type HeaderProps = {
  onAuthClick: () => void;
  onCartClick: () => void;
  onOrdersClick: () => void;
};

export function Header({ onAuthClick, onCartClick, onOrdersClick }: HeaderProps) {
  const { user, signOut } = useAuth();
  const { cartCount } = useCart();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#9C0666] to-[#7d0552] rounded-full flex items-center justify-center">
              <img src="https://i.imgur.com/1vEdA15.png" />

            </div>
            <h1 className="text-2xl font-bold text-gray-900">Lolis Store</h1>
          </div>

          <div className="flex items-center space-x-4">
            {user && (
              <button
                onClick={onOrdersClick}
                className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-[#9C0666] transition-colors"
              >
                <Package size={20} />
                <span className="hidden sm:inline">Mis Pedidos</span>
              </button>
            )}

            <button
              onClick={onCartClick}
              className="relative flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-[#9C0666] transition-colors"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#9C0666] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
              <span className="hidden sm:inline">Carrito</span>
            </button>

            {user ? (
              <button
                onClick={signOut}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200 transition-colors"
              >
                <LogOut size={20} />
                <span className="hidden sm:inline">Salir</span>
              </button>
            ) : (
              <button
                onClick={onAuthClick}
                className="flex items-center space-x-2 px-4 py-2 bg-[#9C0666] rounded-lg text-white hover:bg-[#7d0552] transition-colors"
              >
                <User size={20} />
                <span className="hidden sm:inline">Ingresar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
