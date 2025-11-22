import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategorySection } from './components/CategorySection';
import { MultimediaSection } from './components/MultimediaSection';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrdersModal } from './components/OrdersModal';

function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = () => {
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 5000);
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Header
            onAuthClick={() => setIsAuthModalOpen(true)}
            onCartClick={() => setIsCartOpen(true)}
            onOrdersClick={() => setIsOrdersOpen(true)}
          />

          <Hero />

          <div id="pantalones">
            <CategorySection
              title="Pantalones"
              category="pantalones"
              onAuthRequired={() => setIsAuthModalOpen(true)}
            />
          </div>

          <div id="blusas">
            <CategorySection
              title="Blusas"
              category="blusas"
              onAuthRequired={() => setIsAuthModalOpen(true)}
            />
          </div>

          <div id="vestidos">
            <CategorySection
              title="Vestidos"
              category="vestidos"
              onAuthRequired={() => setIsAuthModalOpen(true)}
            />
          </div>

          <div id="faldas">
            <CategorySection
              title="Faldas"
              category="faldas"
              onAuthRequired={() => setIsAuthModalOpen(true)}
            />
          </div>

          <div id="conjuntos">
            <CategorySection
              title="Conjuntos"
              category="conjuntos"
              onAuthRequired={() => setIsAuthModalOpen(true)}
            />
          </div>

          <div id="nueva-coleccion">
            <CategorySection
              title="Nueva Colección"
              category="nueva-coleccion"
              onAuthRequired={() => setIsAuthModalOpen(true)}
            />
          </div>

          <MultimediaSection />

          <Footer />

          <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            onCheckout={handleCheckout}
          />

          <CheckoutModal
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            onSuccess={handleOrderSuccess}
          />

          <OrdersModal isOpen={isOrdersOpen} onClose={() => setIsOrdersOpen(false)} />

          {showSuccessMessage && (
            <div className="fixed bottom-8 right-8 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 animate-bounce">
              <p className="font-semibold">Pedido realizado con éxito</p>
              <p className="text-sm">Recibirás un correo de confirmación pronto</p>
            </div>
          )}
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
