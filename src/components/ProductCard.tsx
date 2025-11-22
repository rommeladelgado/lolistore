import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Product } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

type ProductCardProps = {
  product: Product;
  onAuthRequired: () => void;
};

export function ProductCard({ product, onAuthRequired }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState(product.size[0]);
  const [selectedColor, setSelectedColor] = useState(product.color[0]);
  const [showOptions, setShowOptions] = useState(false);
  const [adding, setAdding] = useState(false);
  const { user } = useAuth();
  const { addToCart } = useCart();

  const handleAddToCart = async () => {
    if (!user) {
      onAuthRequired();
      return;
    }

    setAdding(true);
    try {
      await addToCart(product.id, selectedSize, selectedColor, 1);
      setShowOptions(false);
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="relative h-72 overflow-hidden bg-gray-100">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {product.featured && (
          <span className="absolute top-3 left-3 bg-[#9C0666] text-white px-3 py-1 rounded-full text-xs font-semibold">
            Destacado
          </span>
        )}
      </div>

      <div className="p-5">
        <span className="text-xs font-medium text-[#9C0666] uppercase tracking-wide">
          {product.category}
        </span>
        <h3 className="text-lg font-semibold text-gray-900 mt-1 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-gray-900">${product.price}</span>
          <span className="text-sm text-gray-500">{product.stock} en stock</span>
        </div>

        {!showOptions ? (
          <button
            onClick={() => setShowOptions(true)}
            className="w-full bg-[#9C0666] text-white py-2 rounded-lg font-semibold hover:bg-[#7d0552] transition-colors flex items-center justify-center space-x-2"
          >
            <ShoppingCart size={18} />
            <span>Agregar al Carrito</span>
          </button>
        ) : (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Talla</label>
              <select
                value={selectedSize}
                onChange={e => setSelectedSize(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9C0666] focus:border-transparent"
              >
                {product.size.map(size => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Color</label>
              <select
                value={selectedColor}
                onChange={e => setSelectedColor(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9C0666] focus:border-transparent"
              >
                {product.color.map(color => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => setShowOptions(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                Cancelar
              </button>
              <button
                onClick={handleAddToCart}
                disabled={adding}
                className="flex-1 px-4 py-2 bg-[#9C0666] text-white rounded-lg hover:bg-[#7d0552] transition-colors text-sm font-semibold disabled:opacity-50"
              >
                {adding ? 'Agregando...' : 'Confirmar'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
