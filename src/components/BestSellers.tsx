import { useCart } from '../context/CartContext';
import image2 from '../assets/images/image2.jpeg';
import image3 from '../assets/images/image3.jpeg';
import image4 from '../assets/images/image4.jpeg';
import image5 from '../assets/images/image5.jpeg';

const products = [
  { 
    id: 1, 
    name: "Hourglass Black Dress", 
    price: "€49.99", 
    image: image2,
    soldOut: false 
  },
  { 
    id: 2, 
    name: "Viny Black Dress", 
    price: "€49.99", 
    image: image3,
    soldOut: true 
  },
  { 
    id: 3, 
    name: "Black Aura Skirt", 
    price: "€49.99", 
    image: image4,
    soldOut: false 
  },
  { 
    id: 4, 
    name: "Black Slip Dress", 
    price: "€49.99", 
    image: image5,
    soldOut: true 
  },
];

export default function BestSellers() {
  const { addToCart } = useCart();

  return (
    <section id="bestsellers" className="py-20 px-6 md:px-12 max-w-[1400px] mx-auto">
      <h2 className="text-3xl md:text-4xl font-serif text-center mb-16 text-gray-900">
        Our Best Sellers
      </h2>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
        {products.map(product => (
          <div key={product.id} className="flex flex-col group cursor-pointer relative">
            {product.soldOut && (
              <span className="absolute top-3 right-3 bg-gray-100 text-gray-500 text-[10px] px-3 py-1.5 z-10 uppercase tracking-widest font-medium">
                Sold out
              </span>
            )}
            <div className="aspect-[3/4] overflow-hidden mb-4 bg-gray-50 relative">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              
              {!product.soldOut && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                  }}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-black px-6 py-3 w-[80%] text-[10px] sm:text-xs uppercase tracking-widest font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-lg hover:bg-black hover:text-white"
                >
                  Add to Cart
                </button>
              )}
            </div>
            <h3 className="text-[13px] text-gray-800 tracking-wide">{product.name}</h3>
            <p className="text-[13px] text-gray-500 mt-1">{product.price}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-black text-white px-10 py-3 text-xs tracking-widest uppercase hover:bg-gray-800 transition-colors rounded-sm"
        >
          Shop now
        </button>
      </div>
    </section>
  );
}
