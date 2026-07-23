import image4 from "../assets/images/image4.jpeg";
import image5 from "../assets/images/image5.jpeg";

export default function SplitBanners() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2">
      <div className="relative h-[50vh] md:h-[70vh] bg-gray-100 overflow-hidden group cursor-pointer">
        <img 
          src={image4} 
          alt="New arrivals"
          className="w-full h-full object-cover object-[50%_30%] group-hover:scale-105 transition-transform duration-1000 ease-out" 
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
          <h2 className="text-white text-3xl md:text-5xl font-serif drop-shadow-md transform group-hover:-translate-y-2 transition-transform duration-500">
            New Arrivals
          </h2>
        </div>
      </div>
      
      <div className="relative h-[50vh] md:h-[70vh] bg-gray-100 overflow-hidden group cursor-pointer">
        <img 
          src={image5} 
          alt="Bestsellers"
          className="w-full h-full object-cover object-[50%_30%] group-hover:scale-105 transition-transform duration-1000 ease-out" 
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
          <h2 className="text-white text-3xl md:text-5xl font-serif drop-shadow-md transform group-hover:-translate-y-2 transition-transform duration-500">
            Bestsellers
          </h2>
        </div>
      </div>
    </section>
  );
}
