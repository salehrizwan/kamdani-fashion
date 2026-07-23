import { useCart } from '../context/CartContext';
import { X, Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function CartSidebar() {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, clearCart } = useCart();
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  if (!isCartOpen) return null;

  const total = cartItems.reduce((acc, item) => {
    const price = parseFloat(item.price.replace('€', ''));
    return acc + price * item.quantity;
  }, 0);

  const handleCheckout = () => {
    setIsOrdering(true);
    // Simulate API call for checkout
    setTimeout(() => {
      setIsOrdering(false);
      setOrderSuccess(true);
      clearCart();
      setTimeout(() => {
        setOrderSuccess(false);
        setIsCartOpen(false);
      }, 3000);
    }, 1500);
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />
      <div className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-[101] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-serif">Your Cart</h2>
          <button onClick={() => setIsCartOpen(false)} className="hover:opacity-70 transition-opacity">
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {orderSuccess ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 animate-in fade-in zoom-in duration-500">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h3 className="text-2xl font-serif">Order Placed!</h3>
              <p className="text-gray-500 text-sm">Thank you for your purchase.</p>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
              <p className="text-gray-500">Your cart is empty.</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-sm underline hover:no-underline"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="flex gap-4 items-center">
                <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-sm" />
                <div className="flex-1">
                  <h4 className="text-sm font-medium">{item.name}</h4>
                  <p className="text-sm text-gray-500">{item.price}</p>
                  <p className="text-xs text-gray-400 mt-1">Qty: {item.quantity}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 transition-colors p-2"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {!orderSuccess && cartItems.length > 0 && (
          <div className="p-6 border-t bg-gray-50">
            <div className="flex justify-between mb-4 font-medium">
              <span>Total</span>
              <span>€{total.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleCheckout}
              disabled={isOrdering}
              className="w-full bg-black text-white py-4 uppercase tracking-widest text-xs font-medium hover:bg-gray-800 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {isOrdering ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                'Place Order'
              )}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
