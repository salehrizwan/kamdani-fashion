import { Search, User, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { cartCount, setIsCartOpen } = useCart();

  return (
    <header className="bg-white py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-50 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="flex-1 flex items-center">
        <a href="/" className="text-xl md:text-2xl font-serif tracking-wide whitespace-nowrap">Kamdani Fashion House</a>
      </div>
      
      <nav className="hidden md:flex flex-1 justify-center space-x-8 text-[13px] text-gray-800 tracking-wide">
        <a href="#" className="hover:text-black transition-colors">Home</a>
        <a href="#" className="hover:text-black transition-colors">Products</a>
        <a href="#" className="hover:text-black transition-colors">Collections</a>
        <a href="#" className="hover:text-black transition-colors">Contact Us</a>
      </nav>

      <div className="flex-1 flex justify-end items-center space-x-5">
        <button aria-label="Search" className="text-gray-800 hover:text-black"><Search size={18} strokeWidth={1.5} /></button>
        <button aria-label="Account" className="text-gray-800 hover:text-black"><User size={18} strokeWidth={1.5} /></button>
        <button 
          aria-label="Cart" 
          className="text-gray-800 hover:text-black relative"
          onClick={() => setIsCartOpen(true)}
        >
          <ShoppingBag size={18} strokeWidth={1.5} />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-black text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-in zoom-in duration-300">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
